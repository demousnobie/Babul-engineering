import { useEffect, useState, type FormEvent } from 'react';
import { type User } from 'firebase/auth';
import {
  ClipboardList,
  ExternalLink,
  FileText,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  BUSINESS_DIVISIONS,
  COMPANY_PROFILE,
  COMPANY_VALUES_AND_SLOGANS,
  EXECUTIVE_GOVERNANCE_TRIAD,
  INITIAL_SETUP_BUDGET,
  NEW_SERVICES_EXPANSION,
  RISK_REGISTER,
  ROADMAP_PHASES,
  SAKIB_CHARTER,
  SERVICES_CATALOG,
  STARTUP_MONTHLY_BUDGET,
  TEN_POINT_RESOLUTION,
} from '../data/proposalData';
import { formatBDT, type BoqResult } from '../utils/engineeringLogic';
import {
  initWorkspaceAuth,
  signInWithGoogleWorkspace,
  signOutWorkspace,
} from '../utils/workspaceAuth';
import {
  createGoogleDocFromText,
  createGoogleIntakeForm,
  fetchGoogleFormResponses,
  fetchGoogleKeepNotes,
  listAppWorkspaceFiles,
  type KeepNoteItem,
  type WorkspaceDocResult,
  type WorkspaceDriveFile,
  type WorkspaceFormResponseItem,
  type WorkspaceFormResult,
} from '../utils/workspaceApi';

export interface SecretVaultNote {
  id: string;
  title: string;
  category: 'MD Directive' | 'DOA Policy' | 'Tier 03 Restricted' | 'Risk Alert';
  body: string;
  updatedAt: string;
}

interface WorkspaceVaultViewProps {
  boqResult: BoqResult;
  notes: SecretVaultNote[];
  onAddNote: (note: SecretVaultNote) => void;
  onDeleteNote: (id: string) => void;
}

type PendingAction =
  | { type: 'create_proposal_doc' }
  | { type: 'create_boq_doc' }
  | { type: 'create_vault_doc' }
  | { type: 'create_client_form' }
  | { type: 'create_hiring_form' };

export function WorkspaceVaultView({
  boqResult,
  notes,
  onAddNote,
  onDeleteNote,
}: WorkspaceVaultViewProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);
  const [workspaceStatus, setWorkspaceStatus] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState(false);

  const [createdDocs, setCreatedDocs] = useState<WorkspaceDocResult[]>([]);
  const [createdForms, setCreatedForms] = useState<WorkspaceFormResult[]>([]);
  const [driveFiles, setDriveFiles] = useState<WorkspaceDriveFile[]>([]);
  const [formResponses, setFormResponses] = useState<
    Record<string, WorkspaceFormResponseItem[]>
  >({});
  const [keepNotes, setKeepNotes] = useState<KeepNoteItem[]>([]);
  const [keepWarning, setKeepWarning] = useState<string | null>(null);

  // Explicit confirmation dialog state for mutating Workspace actions
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  // Local RBAC Governance Vault form state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCategory, setNoteCategory] =
    useState<SecretVaultNote['category']>('MD Directive');
  const [noteBody, setNoteBody] = useState('');
  const [noteError, setNoteError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initWorkspaceAuth(
      (authedUser, token) => {
        setUser(authedUser);
        setAccessToken(token);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setWorkspaceError(null);
    try {
      const result = await signInWithGoogleWorkspace();
      setUser(result.user);
      setAccessToken(result.accessToken);
      setNeedsAuth(false);
      setWorkspaceStatus('Connected to Google Workspace (Docs, Forms & Drive).');
      const files = await listAppWorkspaceFiles(result.accessToken).catch(() => []);
      setDriveFiles(files);
    } catch (err: unknown) {
      setWorkspaceError(
        err instanceof Error ? err.message : 'Google Workspace Sign-In failed.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOutWorkspace();
    setUser(null);
    setAccessToken(null);
    setNeedsAuth(true);
    setDriveFiles([]);
    setWorkspaceStatus('Signed out from Google Workspace.');
  };

  const buildCompleteProposalText = () => {
    const divisionLines = BUSINESS_DIVISIONS.map(
      (d) => `Division ${d.code}: ${d.name} (${d.nameBn})\n   Scope: ${d.scopeSummary}`
    ).join('\n');
    const servicesLines = SERVICES_CATALOG.map(
      (s) => `${s.code}. ${s.title} (${s.titleBn}) — ${s.rateGuide}\n   Role: ${s.sakibRole}`
    ).join('\n');
    const newServicesLines = NEW_SERVICES_EXPANSION.map(
      (n) => `${n.no}. ${n.titleBn} (${n.executionModel}) -> ${n.revenueType}`
    ).join('\n');
    const setupTotal = INITIAL_SETUP_BUDGET.reduce((s, i) => s + i.amountBdt, 0);
    const opsTotal = STARTUP_MONTHLY_BUDGET.reduce((s, i) => s + i.monthlyBdt, 0);
    const roadmapLines = ROADMAP_PHASES.map(
      (p) => `${p.phase}: ${p.titleBn} (${p.revenueTarget})`
    ).join('\n');
    const riskLines = RISK_REGISTER.slice(0, 6)
      .map((r) => `- ${r.riskBn}: ${r.mitigation}`)
      .join('\n');
    const resolutionLines = TEN_POINT_RESOLUTION.join('\n');

    const leadershipLines = EXECUTIVE_GOVERNANCE_TRIAD.map(
      (m) => `- ${m.roleTitle} (${m.personLabel}): ${m.authorityTag}`
    ).join('\n');

    const sloganLines = COMPANY_VALUES_AND_SLOGANS.teamSlogans
      .map((s) => `- ${s.teamNameBn}: ${s.sloganBn}`)
      .join('\n');

    return `${COMPANY_PROFILE.nameEn} (${COMPANY_PROFILE.since})
MASTER BUSINESS DEVELOPMENT & OPERATIONAL PROPOSAL
${COMPANY_PROFILE.tagline} · ${COMPANY_PROFILE.pillars}
Core Motto: ${COMPANY_VALUES_AND_SLOGANS.coreSloganBn}
Office: ${COMPANY_PROFILE.office}
Hotline: ${COMPANY_PROFILE.hotline} | Email: ${COMPANY_PROFILE.email}

CULTURE, POSITIVE ETHICS & TEAM SLOGANS
${COMPANY_VALUES_AND_SLOGANS.ethicsStatement}
${sloganLines}

3-PILLAR LEADERSHIP & GOVERNANCE STRUCTURE
${leadershipLines}

SUBMITTED BY
${SAKIB_CHARTER.titleLine1}
${SAKIB_CHARTER.titleLine2}
${SAKIB_CHARTER.titleLine3}
${SAKIB_CHARTER.companyLine}
Qualification: ${SAKIB_CHARTER.qualification}
Reporting: ${SAKIB_CHARTER.reportingLine}
Initial Salary: ${formatBDT(SAKIB_CHARTER.startingSalaryBdt)}/month + Performance Review (Day 30/60/90)
Governance Note: ${SAKIB_CHARTER.governanceNote}
Approval Rule: ${SAKIB_CHARTER.approvalRule}

FIVE BUSINESS DIVISIONS
${divisionLines}

CORE & SUPPLY SERVICES (01-11)
${servicesLines}

NEW EXPANDED SERVICES (01-12)
${newServicesLines}

LEAN FINANCIAL PLAN
One-Time Setup Allocation: ${formatBDT(setupTotal)} (Phased across 9 categories)
Monthly Operating Expense Sample: ${formatBDT(opsTotal)}/month
Accounting Rule: Revenue != Gross Profit != Net Profit
Cashflow Schedule: 25% Mobilization / 30% Structure / 25% Fit-out / 20% Handover

90-DAY IMPLEMENTATION ROADMAP
${roadmapLines}

KEY RISK MITIGATIONS
${riskLines}

10-POINT MANAGEMENT RESOLUTION
${resolutionLines}

EXECUTIVE AUTHORIZATION RECORD
Status: Proposed — Effective Upon Founder & CEO Approval
Submitted By: ${SAKIB_CHARTER.titleLine1} (${SAKIB_CHARTER.titleLine2} | ${SAKIB_CHARTER.titleLine3})
Approved By: Founder & CEO — Janab Babul Saheb, ${COMPANY_PROFILE.nameEn}
Guardian Concurrence: Chairman (Madam), ${COMPANY_PROFILE.nameEn}
`;
  };

  const buildBoqDocText = () => {
    const lines = boqResult.lineItems
      .filter((i) => i.enabled)
      .map((i) => `- ${i.label}: ${formatBDT(i.ratePerSqft)}/sqft -> ${formatBDT(i.subtotalBdt)}`)
      .join('\n');

    return `${COMPANY_PROFILE.nameEn} — OFFICIAL BOQ & QUOTATION SUMMARY
Prepared by: ${SAKIB_CHARTER.titleLine1} (${SAKIB_CHARTER.titleLine2} | ${SAKIB_CHARTER.titleLine3}) · Subject to Founder & CEO Approval
Total Built-Up Area: ${boqResult.totalAreaSqft.toLocaleString('en-US')} sqft
Final Client Quotation: ${formatBDT(boqResult.clientTotalQuoteBdt)} (${formatBDT(boqResult.ratePerSqftFinal)}/sqft)

ITEMIZED BREAKDOWN
${lines}

ESTIMATED MATERIALS
Cement: ${boqResult.materials.cementBags} Bags | MS Rod: ${boqResult.materials.msRodTons} Tons | Bricks: ${boqResult.materials.bricksCount} Pcs | Sand: ${boqResult.materials.sandCft} CFT | Tiles: ${boqResult.materials.tilesSqft} Sqft

MILESTONE PAYMENT SCHEDULE
25% Mobilization: ${formatBDT(boqResult.paymentSchedule[0]?.amountBdt ?? 0)}
30% Structural/Slab: ${formatBDT(boqResult.paymentSchedule[1]?.amountBdt ?? 0)}
25% Fit-out/MEP/Steel: ${formatBDT(boqResult.paymentSchedule[2]?.amountBdt ?? 0)}
20% Handover: ${formatBDT(boqResult.paymentSchedule[3]?.amountBdt ?? 0)}
`;
  };

  const getPendingDialogCopy = (action: PendingAction) => {
    switch (action.type) {
      case 'create_proposal_doc':
        return {
          title: 'Export 20-Part Proposal to Google Docs?',
          description:
            'This will create a new Google Doc titled "Babul Engineering — Master Business & Operational Proposal" in your Google Drive.',
          confirmLabel: 'Create Google Doc',
        };
      case 'create_boq_doc':
        return {
          title: 'Export Live BOQ Quote to Google Docs?',
          description: `This will create a new Google Doc containing your ${boqResult.totalAreaSqft.toLocaleString('en-US')} sqft BOQ quotation (${formatBDT(boqResult.clientTotalQuoteBdt)}).`,
          confirmLabel: 'Export BOQ Doc',
        };
      case 'create_vault_doc':
        return {
          title: 'Backup Restricted Notes to Google Docs?',
          description: `This will create a private Google Doc containing ${notes.length} RBAC restricted management note(s).`,
          confirmLabel: 'Backup to Google Doc',
        };
      case 'create_client_form':
        return {
          title: 'Create Client Inquiry Form in Google Forms?',
          description:
            'This will create a live Google Form for collecting client building location, area (sqft), required division, and phone number.',
          confirmLabel: 'Create Client Form',
        };
      case 'create_hiring_form':
        return {
          title: 'Create Staff & Mistri Hiring Form in Google Forms?',
          description:
            'This will create a live Google Form for recruiting Site Supervisors, 11-Trade Mistris, and Material Vendors.',
          confirmLabel: 'Create Hiring Form',
        };
    }
  };

  const executeConfirmedWorkspaceAction = async () => {
    if (!pendingAction || !accessToken) {
      setPendingAction(null);
      setWorkspaceError('Sign in with Google first to sync with Docs or Forms.');
      return;
    }

    const action = pendingAction;
    setPendingAction(null);
    setBusyAction(true);
    setWorkspaceError(null);
    setWorkspaceStatus(null);

    try {
      if (action.type === 'create_proposal_doc') {
        const doc = await createGoogleDocFromText(
          accessToken,
          'Babul Engineering — Master Business & Operational Proposal',
          buildCompleteProposalText()
        );
        setCreatedDocs((prev) => [doc, ...prev]);
        setWorkspaceStatus(`Created Google Doc "${doc.title}".`);
      } else if (action.type === 'create_boq_doc') {
        const doc = await createGoogleDocFromText(
          accessToken,
          `Babul Engineering — BOQ Quotation (${boqResult.totalAreaSqft} sqft)`,
          buildBoqDocText()
        );
        setCreatedDocs((prev) => [doc, ...prev]);
        setWorkspaceStatus(`Exported BOQ Quote to Google Doc "${doc.title}".`);
      } else if (action.type === 'create_vault_doc') {
        const body = notes
          .map(
            (n) =>
              `[${n.category}] ${n.title} (${n.updatedAt})\n${n.body}\n----------------------------------------`
          )
          .join('\n\n');
        const doc = await createGoogleDocFromText(
          accessToken,
          'Babul Engineering — Restricted RBAC Management Notes',
          body || 'No notes recorded yet.'
        );
        setCreatedDocs((prev) => [doc, ...prev]);
        setWorkspaceStatus(`Backed up ${notes.length} management notes to Google Docs.`);
      } else if (action.type === 'create_client_form') {
        const form = await createGoogleIntakeForm(
          accessToken,
          'Babul Engineering — Client Project & BOQ Intake',
          'Complete Engineering Solutions (Uttara, Dhaka-1230 · Hotline: 01805 853 261).',
          [
            'Client Full Name & Phone Number',
            'Project Location / Plot Address (e.g., Uttara, Gazipur, Dhaka)',
            'Required Service (Architecture, Construction, Tiles/Paint/Interior, Aluminum/Glass, MEP, SS/MS Grill, BOQ)',
            'Approximate Area (sqft) & Number of Floors',
            'Target Start Timeline & Budget Range (BDT)',
          ]
        );
        setCreatedForms((prev) => [form, ...prev]);
        setWorkspaceStatus(`Created Google Form "${form.title}".`);
      } else if (action.type === 'create_hiring_form') {
        const form = await createGoogleIntakeForm(
          accessToken,
          'Babul Engineering — Engineer, Supervisor & Mistri Intake',
          'Recruitment & 11-Trade Roster Registration · Babul Engineering.',
          [
            'Applicant Name & Mobile Number',
            'Trade / Role (Site Supervisor, Tiles Mistri, Painter, Aluminum/Glass, Electrician/Plumber, SS/MS Welder)',
            'Years of Experience & Past Dhaka Projects',
            'Expected Monthly Salary or Sqft/Daily Rate (BDT)',
            'NID Verification Availability & References',
          ]
        );
        setCreatedForms((prev) => [form, ...prev]);
        setWorkspaceStatus(`Created Hiring Form "${form.title}".`);
      }

      const files = await listAppWorkspaceFiles(accessToken).catch(() => []);
      setDriveFiles(files);
    } catch (err: unknown) {
      setWorkspaceError(
        err instanceof Error ? err.message : 'Google Workspace operation failed.'
      );
    } finally {
      setBusyAction(false);
    }
  };

  const handleLoadFormResponses = async (formId: string) => {
    if (!accessToken) {
      setWorkspaceError('Sign in with Google to read form responses.');
      return;
    }
    setBusyAction(true);
    setWorkspaceError(null);
    try {
      const responses = await fetchGoogleFormResponses(accessToken, formId);
      setFormResponses((prev) => ({ ...prev, [formId]: responses }));
      setWorkspaceStatus(`Loaded ${responses.length} response(s) from Google Forms.`);
    } catch (err: unknown) {
      setWorkspaceError(
        err instanceof Error ? err.message : 'Failed to load form responses.'
      );
    } finally {
      setBusyAction(false);
    }
  };

  const handleSyncKeep = async () => {
    if (!accessToken) {
      setWorkspaceError('Sign in with Google first to check Google Keep access.');
      return;
    }
    setBusyAction(true);
    setKeepWarning(null);
    try {
      const remoteNotes = await fetchGoogleKeepNotes(accessToken);
      setKeepNotes(remoteNotes);
      setWorkspaceStatus(`Synced ${remoteNotes.length} Google Keep note(s).`);
    } catch (err: unknown) {
      setKeepWarning(
        err instanceof Error ? err.message : 'Unable to reach Google Keep API.'
      );
    } finally {
      setBusyAction(false);
    }
  };

  const handleSaveLocalNote = (e: FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) {
      setNoteError('Both note title and details are required.');
      return;
    }
    setNoteError(null);
    onAddNote({
      id: `note-${Date.now()}`,
      title: noteTitle.trim(),
      category: noteCategory,
      body: noteBody.trim(),
      updatedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
    setNoteTitle('');
    setNoteBody('');
  };

  return (
    <div className="space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white border border-slate-200 rounded-xl p-6">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-amber-700">
            Part 04 &amp; 05 · Google Docs · Google Forms · RBAC Tier-03 Notes
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            ডকুমেন্ট এক্সপোর্ট, ফর্ম ইনটেক ও সংরক্ষিত নোটস (RBAC Vault)
          </h1>
          <p className="text-sm text-slate-600">
            সরাসরি Google Docs-এ ২০-অধ্যায়ের মাস্টার প্রপোজাল/BOQ পাঠান, Google Forms দিয়ে
            ক্লায়েন্ট বা মিস্ত্রী ফর্ম তৈরি করুন এবং ম্যানেজমেন্ট নোট সংরক্ষণ করুন।
          </p>
        </div>

        <div className="shrink-0">
          {needsAuth ? (
            <button
              type="button"
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="gsi-material-button"
            >
              <div className="gsi-material-button-content-wrapper">
                <div className="gsi-material-button-icon">
                  <svg
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                    style={{ display: 'block' }}
                  >
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                    />
                  </svg>
                </div>
                <span className="gsi-material-button-contents">
                  {isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
                </span>
              </div>
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm font-semibold text-slate-900">
                  {user?.displayName || 'Connected Account'}
                </div>
                <div className="text-xs text-slate-500">{user?.email}</div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {workspaceError && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
        >
          {workspaceError}
        </div>
      )}

      {workspaceStatus && (
        <div
          role="status"
          className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900"
        >
          {workspaceStatus}
        </div>
      )}

      {/* Google Docs & Google Forms Action Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Google Docs Card */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">Google Docs Proposal &amp; BOQ Sync</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            ফাউন্ডার ও সিইও, চেয়ারম্যান (ম্যাডাম) বা কর্পোরেট ক্লায়েন্টকে পাঠানোর জন্য পূর্ণাঙ্গ
            ২০-অধ্যায়ের প্রপোজাল ও লাইভ BOQ কোটেশন এক ক্লিকে Google Doc ফাইলে রূপান্তর করুন।
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={busyAction || needsAuth}
              onClick={() => setPendingAction({ type: 'create_proposal_doc' })}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
            >
              Export 20-Part Proposal Doc
            </button>
            <button
              type="button"
              disabled={busyAction || needsAuth}
              onClick={() => setPendingAction({ type: 'create_boq_doc' })}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              Export Live BOQ ({formatBDT(boqResult.clientTotalQuoteBdt)})
            </button>
          </div>

          {createdDocs.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <div className="text-xs font-semibold text-slate-700">Exported Google Docs</div>
              {createdDocs.map((doc) => (
                <a
                  key={doc.documentId}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-blue-700 hover:bg-slate-100"
                >
                  <span className="font-medium truncate">{doc.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Google Forms Card */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-amber-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">
              Google Forms Client &amp; Trade Intake
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            নতুন ক্লায়েন্ট লিড সংগ্রহ এবং ১১ ট্রেডের মিস্ত্রী/সুপারভাইজার নিবন্ধনের জন্য
            তাৎক্ষণিক Google Form তৈরি করুন ও রেসপন্স দেখুন।
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={busyAction || needsAuth}
              onClick={() => setPendingAction({ type: 'create_client_form' })}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
            >
              Create Client Inquiry Form
            </button>
            <button
              type="button"
              disabled={busyAction || needsAuth}
              onClick={() => setPendingAction({ type: 'create_hiring_form' })}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              Create Staff &amp; Mistri Hiring Form
            </button>
          </div>

          {createdForms.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-3">
              {createdForms.map((f) => (
                <div
                  key={f.formId}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2 text-xs"
                >
                  <div className="font-bold text-slate-900">{f.title}</div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={f.responderUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Open Public Form</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={f.editUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Edit Questions</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleLoadFormResponses(f.formId)}
                      className="text-amber-800 font-semibold hover:underline cursor-pointer"
                    >
                      Load Responses
                    </button>
                  </div>
                  {formResponses[f.formId] && (
                    <div className="pt-2 border-t border-slate-200 text-slate-700">
                      {formResponses[f.formId].length === 0 ? (
                        <span>No submissions yet.</span>
                      ) : (
                        <span>{formResponses[f.formId].length} submission(s) received.</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* App Drive Files List (if connected) */}
      {driveFiles.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Recent Babul Engineering Docs &amp; Forms in Drive
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {driveFiles.map((file) => (
              <a
                key={file.id}
                href={file.webViewLink || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-between gap-2 text-xs"
              >
                <span className="font-medium text-slate-900 truncate">{file.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Tier 03 RBAC Management Notes Vault + Google Keep Enterprise Sync */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">
              RBAC Management Notes Vault (Tier 02/03)
            </h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            ভেন্ডর রেট তুলনা, ফাউন্ডার ও সিইও এবং চেয়ারম্যানের নীতিগত নির্দেশনা ও মার্জিন নোটস
            RBAC ৩য় স্তরের অধীনে সংরক্ষণ করুন এবং প্রয়োজনে প্রাইভেট Google Doc হিসেবে ব্যাকআপ নিন।
          </p>

          <form onSubmit={handleSaveLocalNote} className="space-y-3">
            {noteError && (
              <div
                role="alert"
                className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
              >
                {noteError}
              </div>
            )}
            <div>
              <label htmlFor="vault-title" className="block text-xs font-medium text-slate-700 mb-1">
                Note Title
              </label>
              <input
                id="vault-title"
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="e.g., Uttara SS Vendor Quote Comparison"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label
                htmlFor="vault-category"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                RBAC Classification
              </label>
              <select
                id="vault-category"
                value={noteCategory}
                onChange={(e) =>
                  setNoteCategory(e.target.value as SecretVaultNote['category'])
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
              >
                <option value="MD Directive">MD Directive</option>
                <option value="DOA Policy">DOA Policy</option>
                <option value="Tier 03 Restricted">Tier 03 Restricted</option>
                <option value="Risk Alert">Risk Alert</option>
              </select>
            </div>

            <div>
              <label htmlFor="vault-body" className="block text-xs font-medium text-slate-700 mb-1">
                Note Details
              </label>
              <textarea
                id="vault-body"
                rows={3}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
                placeholder="Enter commercial notes, vendor comparisons, or Founder & CEO / Chairman review items..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              Save Management Note
            </button>
          </form>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busyAction || needsAuth}
              onClick={() => setPendingAction({ type: 'create_vault_doc' })}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              Backup Notes to Google Doc
            </button>
            <button
              type="button"
              disabled={busyAction || needsAuth}
              onClick={handleSyncKeep}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" aria-hidden="true" />
              <span>Sync Enterprise Keep</span>
            </button>
          </div>

          {keepWarning && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
              {keepWarning}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-3" data-testid="confidential-notes-list">
          {notes.map((note) => (
            <article
              key={note.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-amber-800">{note.category}</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="text-slate-500 font-mono tabular-nums">{note.updatedAt}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label={`Delete management note '${note.title}'`}
                  className="p-1 text-slate-400 hover:text-red-700 rounded hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <h3 className="text-base font-bold text-slate-900">{note.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {note.body}
              </p>
            </article>
          ))}

          {keepNotes.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-xs font-semibold text-slate-600">Synced Google Keep Notes</div>
              {keepNotes.map((kn) => (
                <div
                  key={kn.name}
                  className="bg-amber-50/40 border border-amber-200 rounded-xl p-4 space-y-1"
                >
                  <div className="font-bold text-sm text-slate-900">{kn.title || 'Untitled Note'}</div>
                  <p className="text-xs text-slate-700">{kn.bodyText}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mandatory User Confirmation Dialog for Workspace Mutations */}
      {pendingAction && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="workspace-confirm-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h2 id="workspace-confirm-title" className="text-lg font-bold text-slate-900">
              {getPendingDialogCopy(pendingAction).title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {getPendingDialogCopy(pendingAction).description}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPendingAction(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeConfirmedWorkspaceAction}
                disabled={busyAction}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
              >
                {busyAction && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{getPendingDialogCopy(pendingAction).confirmLabel}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
