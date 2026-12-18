import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { rankBySimilarity, type SearchableItem } from './src/utils/engineeringLogic';

const app = express();
app.use(express.json({ limit: '2mb' }));

const PORT = Number(process.env.PORT || 3000);

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Cache corpus embeddings in memory to avoid unnecessary repeat calls
let cachedCorpusKey = '';
let cachedEmbeddings: Array<{ item: SearchableItem; embedding: number[] }> = [];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Babul Engineering Command Server' });
});

app.post('/api/ai/agent', async (req, res) => {
  try {
    const { agentType, prompt, context } = req.body as {
      agentType?: 'estimation' | 'strategy' | 'market' | 'recruitment';
      prompt?: string;
      context?: string;
    };

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      res.status(400).json({ error: 'Prompt is required.' });
      return;
    }

    const ai = getAiClient();
    const selectedAgent = agentType || 'strategy';

    const basePersona = `You are the Senior Civil Engineering & Cost Estimation Desk for BABUL ENGINEERING (Est. 2007, Room 11, Level-07, Polwel Carnation Shopping Centre, Sector-08, Uttara, Dhaka-1230; Hotline: 01805 853 261; Email: babulengineering20@gmail.com).
Core Ethos: Honest, transparent, practical engineering advice ("আমরা কথায় নয়, কাজে বিশ্বাসী").
Core Services:
1. Architecture Design, 2D/3D Visualization & RAJUK / Paurashava Plan Approval
2. Digital Land Survey & SPT Soil Investigation
3. Turnkey Building Construction & Civil Site Supervision
4. Interior Fit-Out, Porcelain/Marble Tiles, Floor Grinding & Luxury Paint
5. Aluminium Profiles, 10-12mm Tempered Safety Glass & Curtain Wall Facades
6. Electrical (3-Phase DB, Smart Lighting) & Concealed PPR Plumbing (MEP)
7. SS 304 Railings, MS Security Grills & Industrial Steel Fabrication
8. Itemized BOQ Costing, Direct Material Supply & Annual Building Maintenance (AMC)
Respond concisely, professionally, and helpfully to prospective clients or property owners in natural Bengali or English using realistic Dhaka BDT (৳) market rates, clear structural/material guidance, and practical next steps (such as booking a site visit). Never mention internal company governance, salaries, or proposals.`;

    if (selectedAgent === 'market') {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `${context ? `Project Context:\n${context}\n\n` : ''}Client Question: ${prompt.trim()}`,
        config: {
          systemInstruction: `${basePersona}\nFocus on current Bangladesh/Dhaka construction material market rates (MS Rod/Rebar per ton, Cement per bag, Bricks, Sand, Tiles, RAJUK ECPS setbacks/rules). Cite grounded facts clearly and concisely.`,
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const groundingSources = chunks
        .map((c: { web?: { uri?: string; title?: string } }) => c.web)
        .filter((w): w is { uri: string; title: string } => Boolean(w?.uri));

      res.json({
        text: response.text ?? '',
        model: 'gemini-4-hydrogen',
        agentType: selectedAgent,
        groundingSources,
      });
      return;
    }

    const agentInstructions: Record<string, string> = {
      estimation: `${basePersona}\nProvide clear client-facing BDT (৳) construction or interior cost breakdowns, estimated material quantities (cement bags, MS rod tons, sand cft, tiles sqft), wastage considerations, and realistic timelines for Dhaka sites.`,
      strategy: `${basePersona}\nProvide practical project planning, RAJUK plan approval steps, soil testing checklists, renovation sequencing, and turnkey execution timelines for Dhaka property owners.`,
      recruitment: `${basePersona}\nExplain Babul Engineering's quality assurance standards, 11-trade specialist crew supervision, measurement book (MB) transparency, and material grade verification (60-grade rebar, SS 304 vs 201, tempered glass).`,
    };

    const useHighThinking = selectedAgent === 'strategy' || selectedAgent === 'estimation';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `${context ? `Estimator Context:\n${context}\n\n` : ''}Client Inquiry:\n${prompt.trim()}`,
      config: {
        systemInstruction: agentInstructions[selectedAgent] || basePersona,
        ...(useHighThinking
          ? { thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH } }
          : {}),
      },
    });

    res.json({
      text: response.text ?? '',
      model: 'gemini-4-hydrogen',
      agentType: selectedAgent,
      groundingSources: [],
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI agent request failed.';
    console.error('AI Agent Error:', err);
    res.status(500).json({ error: message });
  }
});

app.post('/api/ai/match', async (req, res) => {
  try {
    const { query, items, topK } = req.body as {
      query?: string;
      items?: SearchableItem[];
      topK?: number;
    };

    if (!query || typeof query !== 'string' || !query.trim()) {
      res.status(400).json({ error: 'Search query is required.' });
      return;
    }
    if (!Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'Searchable items list is required.' });
      return;
    }

    const ai = getAiClient();

    const corpusKey = items.map((i) => `${i.id}:${i.title}`).join('|');
    if (cachedCorpusKey !== corpusKey || cachedEmbeddings.length !== items.length) {
      const itemTexts = items.map(
        (item) => `${item.category} - ${item.title}: ${item.summary}`
      );
      const batchResult = await ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents: itemTexts,
      });

      const vectors = batchResult.embeddings ?? [];
      cachedEmbeddings = items.map((item, idx) => ({
        item,
        embedding: vectors[idx]?.values ?? [],
      }));
      cachedCorpusKey = corpusKey;
    }

    const queryResult = await ai.models.embedContent({
      model: 'gemini-embedding-2',
      contents: query.trim(),
    });
    const queryVector = queryResult.embeddings?.[0]?.values ?? [];

    const ranked = rankBySimilarity(queryVector, cachedEmbeddings, topK || 5);
    res.json({
      query: query.trim(),
      model: 'gemini-embedding-2',
      results: ranked,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Semantic matching request failed.';
    console.error('Embedding Match Error:', err);
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Babul Engineering server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
