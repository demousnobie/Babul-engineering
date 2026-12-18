export interface WorkspaceDocResult {
  documentId: string;
  title: string;
  url: string;
}

export interface WorkspaceFormResult {
  formId: string;
  title: string;
  responderUri: string;
  editUrl: string;
}

export interface WorkspaceDriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface WorkspaceFormResponseItem {
  responseId: string;
  lastSubmittedTime?: string;
  answers: Array<{ questionId: string; values: string[] }>;
}

export interface KeepNoteItem {
  name: string;
  title?: string;
  bodyText?: string;
  updateTime?: string;
}

export async function createGoogleDocFromText(
  accessToken: string,
  title: string,
  content: string
): Promise<WorkspaceDocResult> {
  const createRes = await fetch('https://docs.googleapis.com/v1/documents', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  });

  if (!createRes.ok) {
    const errBody = await createRes.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Google Docs create failed (${createRes.status}).`
    );
  }

  const doc = (await createRes.json()) as { documentId: string; title: string };

  const updateRes = await fetch(
    `https://docs.googleapis.com/v1/documents/${encodeURIComponent(doc.documentId)}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requests: [
          {
            insertText: {
              location: { index: 1 },
              text: content,
            },
          },
        ],
      }),
    }
  );

  if (!updateRes.ok) {
    const errBody = await updateRes.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Google Docs content write failed (${updateRes.status}).`
    );
  }

  return {
    documentId: doc.documentId,
    title: doc.title,
    url: `https://docs.google.com/document/d/${doc.documentId}/edit`,
  };
}

export async function listAppWorkspaceFiles(
  accessToken: string
): Promise<WorkspaceDriveFile[]> {
  const query = encodeURIComponent(
    "trashed = false and (mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/vnd.google-apps.form')"
  );
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&pageSize=15&orderBy=modifiedTime desc&fields=files(id,name,mimeType,modifiedTime,webViewLink)`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Drive file list failed (${res.status}).`
    );
  }

  const data = (await res.json()) as { files?: WorkspaceDriveFile[] };
  return data.files ?? [];
}

export async function createGoogleIntakeForm(
  accessToken: string,
  title: string,
  description: string,
  questions: string[]
): Promise<WorkspaceFormResult> {
  const createRes = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title,
        documentTitle: title,
      },
    }),
  });

  if (!createRes.ok) {
    const errBody = await createRes.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Google Forms create failed (${createRes.status}).`
    );
  }

  const created = (await createRes.json()) as {
    formId: string;
    responderUri: string;
    info?: { title?: string };
  };

  const requests = [
    {
      updateFormInfo: {
        info: { description },
        updateMask: 'description',
      },
    },
    ...questions.map((q, idx) => ({
      createItem: {
        item: {
          title: q,
          questionItem: {
            question: {
              required: idx < 3,
              textQuestion: { paragraph: idx >= 3 },
            },
          },
        },
        location: { index: idx },
      },
    })),
  ];

  const batchRes = await fetch(
    `https://forms.googleapis.com/v1/forms/${encodeURIComponent(created.formId)}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!batchRes.ok) {
    const errBody = await batchRes.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Google Forms question setup failed (${batchRes.status}).`
    );
  }

  return {
    formId: created.formId,
    title: created.info?.title || title,
    responderUri: created.responderUri,
    editUrl: `https://docs.google.com/forms/d/${created.formId}/edit`,
  };
}

export async function fetchGoogleFormResponses(
  accessToken: string,
  formId: string
): Promise<WorkspaceFormResponseItem[]> {
  const safeFormId = encodeURIComponent(formId.trim());
  if (!safeFormId) {
    throw new Error('Form ID is required.');
  }
  const res = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}/responses`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Failed to read form responses (${res.status}).`
    );
  }

  const data = (await res.json()) as {
    responses?: Array<{
      responseId: string;
      lastSubmittedTime?: string;
      answers?: Record<
        string,
        { textAnswers?: { answers?: Array<{ value?: string }> } }
      >;
    }>;
  };

  return (data.responses ?? []).map((r) => ({
    responseId: r.responseId,
    lastSubmittedTime: r.lastSubmittedTime,
    answers: Object.entries(r.answers ?? {}).map(([questionId, ans]) => ({
      questionId,
      values: (ans.textAnswers?.answers ?? []).map((a) => a.value ?? ''),
    })),
  }));
}

export async function fetchGoogleKeepNotes(
  accessToken: string
): Promise<KeepNoteItem[]> {
  const res = await fetch('https://keep.googleapis.com/v1/notes', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    const rawMsg = errBody?.error?.message || `Google Keep API returned ${res.status}`;
    if (res.status === 401 || res.status === 403) {
      throw new Error(
        `Google Keep Enterprise API restriction (${res.status}): Consumer @gmail.com accounts cannot authorize keep.googleapis.com without Google Workspace Enterprise domain-wide delegation. Use Confidential Notes Vault + Google Docs backup below.`
      );
    }
    throw new Error(rawMsg);
  }

  const data = (await res.json()) as {
    notes?: Array<{
      name: string;
      title?: string;
      updateTime?: string;
      body?: { text?: { text?: string } };
    }>;
  };

  return (data.notes ?? []).map((n) => ({
    name: n.name,
    title: n.title,
    bodyText: n.body?.text?.text ?? '',
    updateTime: n.updateTime,
  }));
}
