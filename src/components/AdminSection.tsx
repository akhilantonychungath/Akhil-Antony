import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  Bot,
  Check,
  Database,
  Download,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  ADMIN_EMAILS,
  firebaseProjectId,
  isAuthorizedAdminEmail,
  isFirebaseConfigured,
} from '../lib/firebase';
import {
  deleteLead,
  subscribeToLeads,
  updateLead,
  type LeadRecord,
  type LeadSource,
  type LeadStatus,
} from '../services/leadsService';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AdminSectionProps {
  onBackHome: () => void;
  user: User | null;
  authLoading: boolean;
  authError: string;
  isSigningIn: boolean;
  onGoogleSignIn: () => void;
  onSignOut: () => void;
}

type AdminMenuTab = 'leads' | 'overview' | 'firebase';

const STATUS_META: Record<
  LeadStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New',
    badgeClass:
      'bg-[#FF014F]/12 text-[#FF014F] border border-[#FF014F]/25 dark:bg-[#FF014F]/20 dark:text-[#FF6B98]',
  },
  contacted: {
    label: 'Contacted',
    badgeClass:
      'bg-amber-500/12 text-amber-700 border border-amber-500/25 dark:bg-amber-500/20 dark:text-amber-300',
  },
  qualified: {
    label: 'Qualified',
    badgeClass:
      'bg-emerald-500/12 text-emerald-700 border border-emerald-500/25 dark:bg-emerald-500/20 dark:text-emerald-300',
  },
  archived: {
    label: 'Archived',
    badgeClass:
      'bg-slate-500/12 text-slate-600 border border-slate-400/25 dark:bg-zinc-700/40 dark:text-zinc-300',
  },
};

function formatDateTime(ms: number): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toLocaleString();
  }
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

function exportLeadsToCsv(leads: LeadRecord[]): void {
  const headers = [
    'ID',
    'Name',
    'Email',
    'Phone',
    'Subject',
    'Message',
    'Source',
    'Status',
    'Notes',
    'Created At',
  ];
  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.name,
      lead.email,
      lead.phone,
      lead.subject,
      lead.message,
      lead.source,
      lead.status,
      lead.notes,
      new Date(lead.createdAtMs).toISOString(),
    ]
      .map((cell) => escapeCsvCell(String(cell ?? '')))
      .join(','),
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `akhil-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function AdminSection({
  onBackHome,
  user,
  authLoading,
  authError,
  isSigningIn,
  onGoogleSignIn,
  onSignOut,
}: AdminSectionProps) {
  const [localPreviewMode, setLocalPreviewMode] = useState<boolean>(false);
  const [setupPromptError, setSetupPromptError] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminMenuTab>('leads');
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(true);
  const [leadsError, setLeadsError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | LeadStatus>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | LeadSource>('all');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const [noteDraft, setNoteDraft] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  const canAccessDashboard =
    localPreviewMode ||
    (isFirebaseConfigured && Boolean(user) && isAuthorizedAdminEmail(user?.email));

  useEffect(() => {
    if (isFirebaseConfigured && user && isAuthorizedAdminEmail(user.email)) {
      setLocalPreviewMode(false);
    }
  }, [user]);

  useEffect(() => {
    if (!canAccessDashboard) {
      setLeads([]);
      setLeadsLoading(false);
      return;
    }

    setLeadsLoading(true);
    setLeadsError('');

    const unsubscribe = subscribeToLeads(
      (items) => {
        setLeads(items);
        setLeadsLoading(false);
      },
      (message) => {
        setLeadsError(message);
        setLeadsLoading(false);
      },
      localPreviewMode,
    );

    return () => unsubscribe();
  }, [canAccessDashboard, localPreviewMode]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (sourceFilter !== 'all' && lead.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.subject.toLowerCase().includes(q) ||
        lead.message.toLowerCase().includes(q)
      );
    });
  }, [leads, searchQuery, statusFilter, sourceFilter]);

  const selectedLead = useMemo(() => {
    if (filteredLeads.length === 0) return null;
    return (
      filteredLeads.find((l) => l.id === selectedLeadId) ?? filteredLeads[0]
    );
  }, [filteredLeads, selectedLeadId]);

  useEffect(() => {
    setNoteDraft(selectedLead?.notes ?? '');
    setConfirmDeleteId(null);
    setNoteSavedFeedback(false);
  }, [selectedLead?.id, selectedLead?.notes]);

  const stats = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter((l) => l.status === 'new').length;
    const contactedCount = leads.filter((l) => l.status === 'contacted').length;
    const qualifiedCount = leads.filter((l) => l.status === 'qualified').length;
    const contactFormCount = leads.filter((l) => l.source === 'contact_form').length;
    const chatbotCount = leads.filter((l) => l.source === 'chatbot').length;
    return {
      total,
      newCount,
      contactedCount,
      qualifiedCount,
      contactFormCount,
      chatbotCount,
    };
  }, [leads]);

  const handleSignOut = () => {
    setLocalPreviewMode(false);
    onSignOut();
  };

  const handleStatusChange = async (leadId: string, nextStatus: LeadStatus) => {
    setUpdatingStatusId(leadId);
    try {
      await updateLead(leadId, { status: nextStatus }, localPreviewMode);
    } catch (err) {
      setLeadsError(
        err instanceof Error ? err.message : 'Failed to update lead status.',
      );
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setIsSavingNote(true);
    setNoteSavedFeedback(false);
    try {
      await updateLead(selectedLead.id, { notes: noteDraft }, localPreviewMode);
      setNoteSavedFeedback(true);
      window.setTimeout(() => setNoteSavedFeedback(false), 2000);
    } catch (err) {
      setLeadsError(
        err instanceof Error ? err.message : 'Failed to save notes.',
      );
    } finally {
      setIsSavingNote(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    try {
      await deleteLead(leadId, localPreviewMode);
      setConfirmDeleteId(null);
      if (selectedLeadId === leadId) {
        setSelectedLeadId(null);
      }
    } catch (err) {
      setLeadsError(
        err instanceof Error ? err.message : 'Failed to delete lead.',
      );
    }
  };

  // Loading auth state
  if (authLoading) {
    return (
      <section className="py-24 px-5 flex items-center justify-center">
        <div className="surface-card rounded-2xl p-10 text-center max-w-md w-full">
          <Loader2 className="w-8 h-8 animate-spin text-[#FF014F] mx-auto" />
          <p className="mt-4 text-[15px] font-medium text-[#3C3E41] dark:text-[#D4D4D8]">
            Checking Firebase Admin session...
          </p>
        </div>
      </section>
    );
  }

  // Signed-in with unauthorized Google account
  if (isFirebaseConfigured && user && !isAuthorizedAdminEmail(user.email) && !localPreviewMode) {
    return (
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-lg mx-auto surface-card rounded-2xl p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#FF014F]/10 text-[#FF014F] flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
            Unauthorized Admin Account
          </h1>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
            Signed in as{' '}
            <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
              {user.email}
            </span>
            . Only authorized admin emails ({ADMIN_EMAILS.join(', ')}) can view
            leads.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="px-5 py-2.5 rounded-lg bg-[#FF014F] hover:bg-[#D90042] text-white text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out &amp; Switch Account</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="surface-btn px-5 py-2.5 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer"
            >
              Back to Portfolio
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Not signed in (when Firebase IS configured)
  if (!canAccessDashboard) {
    return (
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-md mx-auto surface-card rounded-2xl p-8 sm:p-10 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#FF014F]/10 text-[#FF014F] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF014F]">
            Google Verification Required
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
            Verify Admin Gmail
          </h1>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
            Sign in and verify with Google (
            <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
              {ADMIN_EMAILS[0] ?? PROFILE.email}
            </span>
            ) to unlock the Leads menu and view client enquiries.
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-[#C81E3A]/30 bg-[#FFF1F2] dark:bg-[#230E16] p-3.5 text-left text-[12px] text-[#9F1239] dark:text-[#FDA4AF] flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {isFirebaseConfigured ? (
            <button
              type="button"
              onClick={onGoogleSignIn}
              disabled={isSigningIn}
              className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#FF014F] hover:bg-[#D90042] disabled:opacity-60 text-white text-[14px] font-semibold shadow-[0_8px_22px_rgba(255,1,79,0.28)] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              {isSigningIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying with Google...</span>
                </>
              ) : (
                <span>Verify with Google ({ADMIN_EMAILS[0] ?? PROFILE.email})</span>
              )}
            </button>
          ) : (
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => setSetupPromptError(true)}
                className="w-full py-3.5 px-5 rounded-xl bg-[#FF014F] hover:bg-[#D90042] text-white text-[14px] font-semibold shadow-[0_8px_22px_rgba(255,1,79,0.28)] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Verify with Google ({ADMIN_EMAILS[0] ?? PROFILE.email})</span>
              </button>

              {setupPromptError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C81E3A]/30 bg-[#FFF1F2] dark:bg-[#230E16] p-3.5 text-left text-[12px] text-[#9F1239] dark:text-[#FDA4AF]"
                >
                  <p className="font-bold">Google OAuth needs your Firebase keys in .env</p>
                  <p className="mt-1">
                    Paste <code>VITE_FIREBASE_API_KEY</code>,{' '}
                    <code>VITE_FIREBASE_AUTH_DOMAIN</code>,{' '}
                    <code>VITE_FIREBASE_PROJECT_ID</code>, and{' '}
                    <code>VITE_FIREBASE_APP_ID</code> from Firebase Console into{' '}
                    <code>Akhil-Antony/.env</code> and restart <code>npm run dev</code>.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setLocalPreviewMode(true)}
                className="surface-btn w-full py-2.5 px-4 rounded-xl text-[13px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] cursor-pointer"
              >
                Preview Local Enquiries (Before Firebase Setup)
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onBackHome}
            className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#64707D] dark:text-[#A1A1AA] hover:text-[#FF014F] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-8 lg:px-12 xl:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Top Banner when running in local preview mode */}
        {!isFirebaseConfigured && (
          <div className="mb-6 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="text-[13px] text-[#3C3E41] dark:text-[#E4E4E7]">
                <p className="font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                  Local Preview Mode — Connect Firebase Console to sync across devices
                </p>
                <p className="mt-0.5 text-[#64707D] dark:text-[#A1A1AA]">
                  Add your <code className="font-semibold">VITE_FIREBASE_*</code>{' '}
                  keys from Firebase Console into <code className="font-semibold">.env</code>{' '}
                  to switch Leads &amp; Google Sign-In to live Cloud Firestore.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('firebase')}
              className="shrink-0 px-3.5 py-2 rounded-lg bg-amber-500 text-white text-[12px] font-semibold hover:bg-amber-600 cursor-pointer"
            >
              View Setup Guide
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sidebar Menu */}
          <aside className="lg:col-span-3 surface-card rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DCE1E7] dark:border-[#FF014F]/20">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF014F]">
                  Admin Panel
                </p>
                <h1 className="text-[18px] font-extrabold text-[#1E2125] dark:text-[#F8FAFC] truncate">
                  {PROFILE.name}
                </h1>
                <p className="text-[12px] text-[#64707D] dark:text-[#A1A1AA] truncate">
                  {user?.email ?? 'Local Preview Admin'}
                </p>
              </div>
            </div>

            <nav aria-label="Admin menu" className="space-y-1.5">
              <button
                type="button"
                onClick={() => setActiveTab('leads')}
                className={`w-full px-3.5 py-2.5 rounded-xl text-[14px] font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'leads'
                    ? 'bg-[#FF014F] text-white shadow-[0_6px_16px_rgba(255,1,79,0.28)]'
                    : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:bg-white/60 dark:hover:bg-white/5'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Inbox className="w-4 h-4" />
                  <span>Leads</span>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                    activeTab === 'leads'
                      ? 'bg-white/20 text-white'
                      : 'bg-[#FF014F]/12 text-[#FF014F]'
                  }`}
                >
                  {stats.newCount > 0 ? `${stats.newCount} new` : stats.total}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`w-full px-3.5 py-2.5 rounded-xl text-[14px] font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-[#FF014F] text-white shadow-[0_6px_16px_rgba(255,1,79,0.28)]'
                    : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:bg-white/60 dark:hover:bg-white/5'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Overview</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('firebase')}
                className={`w-full px-3.5 py-2.5 rounded-xl text-[14px] font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeTab === 'firebase'
                    ? 'bg-[#FF014F] text-white shadow-[0_6px_16px_rgba(255,1,79,0.28)]'
                    : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:bg-white/60 dark:hover:bg-white/5'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Firebase Setup</span>
              </button>
            </nav>

            <div className="pt-4 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 space-y-2">
              <button
                type="button"
                onClick={onBackHome}
                className="surface-btn w-full px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Portfolio</span>
              </button>

              {user && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full px-3.5 py-2 rounded-xl text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA] hover:text-[#FF014F] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {leadsError && (
              <div
                role="alert"
                className="rounded-xl border border-[#C81E3A]/30 bg-[#FFF1F2] dark:bg-[#230E16] px-4 py-3 text-[13px] text-[#9F1239] dark:text-[#FDA4AF] flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{leadsError}</span>
              </div>
            )}

            {/* LEADS MENU VIEW */}
            {activeTab === 'leads' && (
              <div className="space-y-5">
                {/* Header + Filters */}
                <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                        Lead Menu
                      </h2>
                      <p className="text-[13px] text-[#64707D] dark:text-[#A1A1AA]">
                        All inquiries submitted from the Contact form and AI Chatbot.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={filteredLeads.length === 0}
                      onClick={() => exportLeadsToCsv(filteredLeads)}
                      className="surface-btn px-4 py-2 rounded-xl text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export CSV</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-6 relative">
                      <Search className="w-4 h-4 text-[#64707D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by name, email, subject, message..."
                        className="surface-input w-full rounded-xl pl-10 pr-3.5 py-2.5 text-[13px]"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <select
                        aria-label="Filter by status"
                        value={statusFilter}
                        onChange={(e) =>
                          setStatusFilter(e.target.value as 'all' | LeadStatus)
                        }
                        className="surface-input w-full rounded-xl px-3.5 py-2.5 text-[13px]"
                      >
                        <option value="all">All Statuses</option>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <div className="md:col-span-3">
                      <select
                        aria-label="Filter by source"
                        value={sourceFilter}
                        onChange={(e) =>
                          setSourceFilter(e.target.value as 'all' | LeadSource)
                        }
                        className="surface-input w-full rounded-xl px-3.5 py-2.5 text-[13px]"
                      >
                        <option value="all">All Sources</option>
                        <option value="contact_form">Contact Form</option>
                        <option value="chatbot">AI Chatbot</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Master-Detail Grid */}
                {leadsLoading ? (
                  <div className="surface-card rounded-2xl p-12 text-center">
                    <Loader2 className="w-7 h-7 animate-spin text-[#FF014F] mx-auto" />
                    <p className="mt-3 text-[14px] text-[#64707D] dark:text-[#A1A1AA]">
                      Loading leads...
                    </p>
                  </div>
                ) : filteredLeads.length === 0 ? (
                  <div className="surface-card rounded-2xl p-12 text-center">
                    <Inbox className="w-10 h-10 text-[#9AA5B1] mx-auto" />
                    <h3 className="mt-3 text-lg font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      No leads found
                    </h3>
                    <p className="mt-1 text-[13px] text-[#64707D] dark:text-[#A1A1AA] max-w-md mx-auto">
                      {leads.length === 0
                        ? 'Whenever a visitor submits the Contact form or leaves details in the AI Chatbot, their inquiry will appear here automatically.'
                        : 'Try clearing your search or status filter.'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                    {/* Lead List */}
                    <div className="xl:col-span-5 space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
                      {filteredLeads.map((lead) => {
                        const isSelected = selectedLead?.id === lead.id;
                        const statusInfo = STATUS_META[lead.status];
                        return (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => setSelectedLeadId(lead.id)}
                            className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-white dark:bg-[#171724] border-2 border-[#FF014F] shadow-[0_10px_24px_rgba(255,1,79,0.14)]'
                                : 'surface-card hover:border-[#FF014F]/40'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[15px] font-bold text-[#1E2125] dark:text-[#F8FAFC] truncate">
                                  {lead.name}
                                </p>
                                <p className="text-[12px] text-[#64707D] dark:text-[#A1A1AA] truncate">
                                  {lead.email}
                                </p>
                              </div>
                              <span
                                className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusInfo.badgeClass}`}
                              >
                                {statusInfo.label}
                              </span>
                            </div>

                            <p className="mt-2 text-[13px] font-semibold text-[#3C3E41] dark:text-[#E4E4E7] line-clamp-1">
                              {lead.subject}
                            </p>
                            <p className="mt-1 text-[12px] text-[#64707D] dark:text-[#A1A1AA] line-clamp-2">
                              {lead.message}
                            </p>

                            <div className="mt-3 flex items-center justify-between text-[11px] text-[#64707D] dark:text-[#A1A1AA]">
                              <span className="inline-flex items-center gap-1 font-medium">
                                {lead.source === 'chatbot' ? (
                                  <>
                                    <Bot className="w-3.5 h-3.5 text-[#FF014F]" />
                                    <span>Chatbot</span>
                                  </>
                                ) : (
                                  <>
                                    <MessageSquare className="w-3.5 h-3.5 text-[#2563EB]" />
                                    <span>Contact Form</span>
                                  </>
                                )}
                              </span>
                              <span>{formatDateTime(lead.createdAtMs)}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Lead Detail Card */}
                    {selectedLead && (
                      <div className="xl:col-span-7 surface-card rounded-2xl p-6 space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#DCE1E7] dark:border-[#FF014F]/20">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                                {selectedLead.name}
                              </h3>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                  STATUS_META[selectedLead.status].badgeClass
                                }`}
                              >
                                {STATUS_META[selectedLead.status].label}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-500/10 text-[#3C3E41] dark:bg-white/10 dark:text-[#D4D4D8]">
                                {selectedLead.source === 'chatbot'
                                  ? 'AI Chatbot'
                                  : 'Contact Form'}
                              </span>
                            </div>
                            <p className="mt-1 text-[12px] text-[#64707D] dark:text-[#A1A1AA]">
                              Submitted {formatDateTime(selectedLead.createdAtMs)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              aria-label="Update lead status"
                              disabled={updatingStatusId === selectedLead.id}
                              value={selectedLead.status}
                              onChange={(e) =>
                                void handleStatusChange(
                                  selectedLead.id,
                                  e.target.value as LeadStatus,
                                )
                              }
                              className="surface-input rounded-lg px-3 py-1.5 text-[12px] font-semibold"
                            >
                              <option value="new">Status: New</option>
                              <option value="contacted">Status: Contacted</option>
                              <option value="qualified">Status: Qualified</option>
                              <option value="archived">Status: Archived</option>
                            </select>

                            {confirmDeleteId === selectedLead.id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteLead(selectedLead.id)}
                                  className="px-2.5 py-1.5 rounded-lg bg-[#C81E3A] text-white text-[12px] font-semibold cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1.5 rounded-lg text-[12px] text-[#64707D] hover:text-[#1E2125] dark:hover:text-white cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(selectedLead.id)}
                                title="Delete lead"
                                aria-label="Delete lead"
                                className="w-9 h-9 rounded-lg border border-[#DCE1E7] dark:border-white/10 hover:border-[#C81E3A] text-[#64707D] hover:text-[#C81E3A] flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Contact Quick Actions */}
                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href={`mailto:${selectedLead.email}?subject=${encodeURIComponent(
                              `Re: ${selectedLead.subject}`,
                            )}`}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#14141E] border border-[#DCE1E7] dark:border-[#FF014F]/25 text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] hover:border-[#FF014F]"
                          >
                            <Mail className="w-4 h-4 text-[#FF014F]" />
                            <span>{selectedLead.email}</span>
                          </a>

                          {selectedLead.phone && (
                            <>
                              <a
                                href={`tel:${selectedLead.phone.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#14141E] border border-[#DCE1E7] dark:border-[#FF014F]/25 text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] hover:border-[#FF014F]"
                              >
                                <Phone className="w-4 h-4 text-[#FF014F]" />
                                <span>{selectedLead.phone}</span>
                              </a>
                              <a
                                href={`https://wa.me/${selectedLead.phone.replace(/\D/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#16A34A]/10 text-[#15803D] dark:text-[#4ADE80] text-[13px] font-semibold hover:bg-[#16A34A]/20"
                              >
                                <WhatsAppIcon className="w-4 h-4" />
                                <span>WhatsApp</span>
                              </a>
                            </>
                          )}
                        </div>

                        {/* Subject & Message */}
                        <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 p-4 space-y-2">
                          <p className="text-[12px] font-bold uppercase tracking-wider text-[#64707D] dark:text-[#A1A1AA]">
                            Subject
                          </p>
                          <p className="text-[15px] font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                            {selectedLead.subject}
                          </p>
                          <p className="pt-2 text-[12px] font-bold uppercase tracking-wider text-[#64707D] dark:text-[#A1A1AA]">
                            Message
                          </p>
                          <p className="text-[14px] leading-relaxed text-[#3C3E41] dark:text-[#D4D4D8] whitespace-pre-line">
                            {selectedLead.message}
                          </p>
                        </div>

                        {/* Chat Transcript if from Chatbot */}
                        {selectedLead.chatTranscript && (
                          <details className="rounded-xl bg-white/60 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 p-4">
                            <summary className="text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer">
                              View Chatbot Conversation Transcript
                            </summary>
                            <pre className="mt-3 text-[12px] leading-relaxed text-[#3C3E41] dark:text-[#D4D4D8] whitespace-pre-wrap font-sans">
                              {selectedLead.chatTranscript}
                            </pre>
                          </details>
                        )}

                        {/* Admin Internal Notes */}
                        <div className="space-y-2">
                          <label
                            htmlFor="admin-lead-notes"
                            className="block text-[13px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8]"
                          >
                            Internal Admin Notes
                          </label>
                          <textarea
                            id="admin-lead-notes"
                            rows={3}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="Add follow-up notes, quoted price, or next steps..."
                            className="surface-input w-full rounded-xl px-3.5 py-2.5 text-[13px] resize-y"
                          />
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => void handleSaveNotes()}
                              disabled={isSavingNote}
                              className="px-4 py-2 rounded-lg bg-[#FF014F] hover:bg-[#D90042] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                            >
                              {isSavingNote ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>Saving...</span>
                                </>
                              ) : (
                                <span>Save Notes</span>
                              )}
                            </button>
                            {noteSavedFeedback && (
                              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#15803D] dark:text-[#4ADE80]">
                                <Check className="w-3.5 h-3.5" />
                                <span>Saved</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* OVERVIEW VIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <div className="surface-card rounded-2xl p-5">
                    <p className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                      Total Leads
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                      {stats.total}
                    </p>
                  </div>
                  <div className="surface-card rounded-2xl p-5">
                    <p className="text-[12px] font-semibold text-[#FF014F]">
                      New / Unread
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                      {stats.newCount}
                    </p>
                  </div>
                  <div className="surface-card rounded-2xl p-5">
                    <p className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                      Contact Form
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                      {stats.contactFormCount}
                    </p>
                  </div>
                  <div className="surface-card rounded-2xl p-5">
                    <p className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                      AI Chatbot
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                      {stats.chatbotCount}
                    </p>
                  </div>
                </div>

                <div className="surface-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-extrabold text-[#1E2125] dark:text-[#F8FAFC] inline-flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#FF014F]" />
                      <span>Pipeline Summary</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('leads')}
                      className="text-[13px] font-semibold text-[#FF014F] hover:underline cursor-pointer"
                    >
                      Open Lead Menu →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[14px]">
                    <div className="rounded-xl bg-white/70 dark:bg-[#101018] p-4 border border-[#DCE1E7] dark:border-white/10">
                      <p className="text-[#64707D] dark:text-[#A1A1AA]">New</p>
                      <p className="mt-1 text-xl font-bold text-[#FF014F] tabular-nums">
                        {stats.newCount}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/70 dark:bg-[#101018] p-4 border border-[#DCE1E7] dark:border-white/10">
                      <p className="text-[#64707D] dark:text-[#A1A1AA]">Contacted</p>
                      <p className="mt-1 text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                        {stats.contactedCount}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/70 dark:bg-[#101018] p-4 border border-[#DCE1E7] dark:border-white/10">
                      <p className="text-[#64707D] dark:text-[#A1A1AA]">Qualified</p>
                      <p className="mt-1 text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {stats.qualifiedCount}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FIREBASE SETUP GUIDE VIEW */}
            {activeTab === 'firebase' && (
              <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                      Firebase Console Configuration
                    </h2>
                    <p className="text-[13px] text-[#64707D] dark:text-[#A1A1AA] mt-0.5">
                      Connect your Firebase Console project to store Contact &amp; Chatbot leads in Cloud Firestore.
                    </p>
                  </div>
                  <a
                    href="https://console.firebase.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-btn px-4 py-2 rounded-xl text-[13px] font-semibold text-[#FF014F] inline-flex items-center gap-1.5"
                  >
                    <span>Open Firebase Console</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 p-4">
                    <p className="text-[#64707D] dark:text-[#A1A1AA]">Firestore Status</p>
                    <p className="mt-1 font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      {isFirebaseConfigured
                        ? `Connected (${firebaseProjectId})`
                        : 'Not Configured (Local Preview Mode)'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 p-4">
                    <p className="text-[#64707D] dark:text-[#A1A1AA]">Authorized Admin Emails</p>
                    <p className="mt-1 font-bold text-[#1E2125] dark:text-[#F8FAFC] break-all">
                      {ADMIN_EMAILS.join(', ')}
                    </p>
                  </div>
                </div>

                <ol className="list-decimal pl-5 space-y-2.5 text-[14px] leading-relaxed text-[#3C3E41] dark:text-[#D4D4D8]">
                  <li>
                    In <strong>Firebase Console</strong>, create a project and register a <strong>Web App</strong>.
                  </li>
                  <li>
                    Enable <strong>Authentication → Sign-in method → Google</strong> and add your domain (e.g.{' '}
                    <code>localhost</code> or your production domain) under <strong>Authorized domains</strong>.
                  </li>
                  <li>
                    Enable <strong>Firestore Database</strong> and publish the included{' '}
                    <code>firestore.rules</code> file so visitors can submit leads while only your admin email can read/update/delete them.
                  </li>
                  <li>
                    Copy the Firebase SDK keys into a <code>.env</code> file (see <code>.env.example</code>) and restart the dev server / rebuild.
                  </li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
