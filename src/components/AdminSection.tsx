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
  UserCheck,
  UserX,
  Users,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  ADMIN_EMAIL,
  firebaseDatabaseId,
  firebaseProjectId,
  isAuthorizedAdminUser,
} from '../lib/firebase';
import {
  deleteLead,
  extractFriendlyFirestoreError,
  LEAD_CONSTRAINTS,
  subscribeToLeads,
  updateLead,
  type LeadRecord,
  type LeadSource,
  type LeadStatus,
} from '../services/leadsService';
import {
  deleteLoginAttempt,
  subscribeToLoginAttempts,
  summarizeUserAgent,
  type LoginAttemptRecord,
} from '../services/loginAttemptsService';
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

type AdminMenuTab = 'leads' | 'logins' | 'overview' | 'firebase';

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

function exportLoginAttemptsToCsv(attempts: LoginAttemptRecord[]): void {
  const headers = [
    'ID',
    'Display Name',
    'Email',
    'Authorized',
    'Email Verified',
    'UID',
    'Provider',
    'Hostname',
    'Device',
    'Attempted At',
  ];
  const rows = attempts.map((attempt) =>
    [
      attempt.id,
      attempt.displayName || 'Unknown',
      attempt.email,
      attempt.authorized ? 'Authorized' : 'Unauthorized',
      attempt.emailVerified ? 'Yes' : 'No',
      attempt.uid,
      attempt.providerId,
      attempt.hostname,
      summarizeUserAgent(attempt.userAgent),
      new Date(attempt.attemptedAtMs).toISOString(),
    ]
      .map((cell) => escapeCsvCell(String(cell ?? '')))
      .join(','),
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `akhil-login-attempts-${new Date().toISOString().slice(0, 10)}.csv`;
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

  const [loginAttempts, setLoginAttempts] = useState<LoginAttemptRecord[]>([]);
  const [loginsLoading, setLoginsLoading] = useState(true);
  const [loginsError, setLoginsError] = useState('');
  const [loginSearch, setLoginSearch] = useState('');
  const [loginFilter, setLoginFilter] = useState<'all' | 'unauthorized' | 'authorized'>('all');
  const [confirmDeleteLoginId, setConfirmDeleteLoginId] = useState<string | null>(null);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  const canAccessDashboard = !authLoading && isAuthorizedAdminUser(user);

  useEffect(() => {
    if (!canAccessDashboard) {
      setLeads([]);
      setLeadsLoading(false);
      setLoginAttempts([]);
      setLoginsLoading(false);
      return;
    }

    setLeadsLoading(true);
    setLeadsError('');
    setLoginsLoading(true);
    setLoginsError('');

    const unsubscribeLeads = subscribeToLeads(
      (items) => {
        setLeads(items);
        setLeadsLoading(false);
      },
      (message) => {
        setLeadsError(message);
        setLeadsLoading(false);
      },
    );

    const unsubscribeLogins = subscribeToLoginAttempts(
      (items) => {
        setLoginAttempts(items);
        setLoginsLoading(false);
      },
      (message) => {
        setLoginsError(message);
        setLoginsLoading(false);
      },
    );

    return () => {
      unsubscribeLeads();
      unsubscribeLogins();
    };
  }, [canAccessDashboard, user?.uid]);

  const filteredLoginAttempts = useMemo(() => {
    const q = loginSearch.trim().toLowerCase();
    return loginAttempts.filter((attempt) => {
      if (loginFilter === 'unauthorized' && attempt.authorized) return false;
      if (loginFilter === 'authorized' && !attempt.authorized) return false;
      if (!q) return true;
      return (
        attempt.email.toLowerCase().includes(q) ||
        attempt.displayName.toLowerCase().includes(q) ||
        attempt.uid.toLowerCase().includes(q) ||
        attempt.hostname.toLowerCase().includes(q)
      );
    });
  }, [loginAttempts, loginSearch, loginFilter]);

  const loginStats = useMemo(() => {
    const total = loginAttempts.length;
    const unauthorized = loginAttempts.filter((a) => !a.authorized).length;
    const authorized = total - unauthorized;
    return { total, unauthorized, authorized };
  }, [loginAttempts]);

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
    onSignOut();
  };

  const handleStatusChange = async (leadId: string, nextStatus: LeadStatus) => {
    setUpdatingStatusId(leadId);
    setLeadsError('');
    try {
      await updateLead(leadId, { status: nextStatus });
    } catch (err) {
      setLeadsError(
        extractFriendlyFirestoreError(err, 'Failed to update lead status.'),
      );
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setIsSavingNote(true);
    setNoteSavedFeedback(false);
    setLeadsError('');
    try {
      await updateLead(selectedLead.id, { notes: noteDraft });
      setNoteSavedFeedback(true);
      window.setTimeout(() => setNoteSavedFeedback(false), 2000);
    } catch (err) {
      setLeadsError(
        extractFriendlyFirestoreError(err, 'Failed to save notes.'),
      );
    } finally {
      setIsSavingNote(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    setLeadsError('');
    try {
      await deleteLead(leadId);
      setConfirmDeleteId(null);
      if (selectedLeadId === leadId) {
        setSelectedLeadId(null);
      }
    } catch (err) {
      setLeadsError(
        extractFriendlyFirestoreError(err, 'Failed to delete lead.'),
      );
    }
  };

  const handleDeleteLoginAttempt = async (attemptId: string) => {
    setLoginsError('');
    try {
      await deleteLoginAttempt(attemptId);
      setConfirmDeleteLoginId(null);
    } catch (err) {
      setLoginsError(
        extractFriendlyFirestoreError(err, 'Failed to delete login attempt.'),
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
  if (user && !isAuthorizedAdminUser(user)) {
    return (
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-lg mx-auto surface-card rounded-2xl p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#FF014F]/10 text-[#FF014F] flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
            Access Denied
          </h1>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
            Signed in as{' '}
            <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
              {user.email ?? 'Unknown account'}
            </span>
            . This admin panel is restricted exclusively to{' '}
            <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
              {ADMIN_EMAIL}
            </span>
            .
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

  // Not signed in
  if (!canAccessDashboard) {
    return (
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-md mx-auto surface-card rounded-2xl p-8 sm:p-10 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#FF014F]/10 text-[#FF014F] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF014F]">
            Admin Only
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
            Sign in with Admin Gmail
          </h1>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
            Sign in with Google using{' '}
            <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
              {ADMIN_EMAIL}
            </span>{' '}
            to access client leads and inquiries.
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

          <button
            type="button"
            onClick={onGoogleSignIn}
            disabled={isSigningIn}
            className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#FF014F] hover:bg-[#D90042] disabled:opacity-60 text-white text-[14px] font-semibold shadow-[0_8px_22px_rgba(255,1,79,0.28)] inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            {isSigningIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in with Google...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Sign in with Google</span>
              </>
            )}
          </button>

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
                  {user?.email}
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
                onClick={() => setActiveTab('logins')}
                className={`w-full px-3.5 py-2.5 rounded-xl text-[14px] font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'logins'
                    ? 'bg-[#FF014F] text-white shadow-[0_6px_16px_rgba(255,1,79,0.28)]'
                    : 'text-[#3C3E41] dark:text-[#D4D4D8] hover:bg-white/60 dark:hover:bg-white/5'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Login Attempts</span>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                    activeTab === 'logins'
                      ? 'bg-white/20 text-white'
                      : loginStats.unauthorized > 0
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : 'bg-slate-500/10 text-[#64707D] dark:text-[#A1A1AA]'
                  }`}
                >
                  {loginStats.total}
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
                <span>Security &amp; Access</span>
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
                            maxLength={LEAD_CONSTRAINTS.notesMax}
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

            {/* LOGIN ATTEMPTS VIEW */}
            {activeTab === 'logins' && (
              <div className="space-y-5">
                {loginsError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#C81E3A]/30 bg-[#FFF1F2] dark:bg-[#230E16] px-4 py-3 text-[13px] text-[#9F1239] dark:text-[#FDA4AF] flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginsError}</span>
                  </div>
                )}

                <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                        Login Attempts
                      </h2>
                      <p className="text-[13px] text-[#64707D] dark:text-[#A1A1AA]">
                        Every Google account that signs in to access the Admin panel is recorded automatically.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={filteredLoginAttempts.length === 0}
                      onClick={() => exportLoginAttemptsToCsv(filteredLoginAttempts)}
                      className="surface-btn px-4 py-2 rounded-xl text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export CSV</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
                    <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 px-4 py-3 flex items-center justify-between">
                      <span className="text-[#64707D] dark:text-[#A1A1AA]">Total Attempts</span>
                      <span className="text-lg font-extrabold text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                        {loginStats.total}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 px-4 py-3 flex items-center justify-between">
                      <span className="text-[#64707D] dark:text-[#A1A1AA]">Unauthorized</span>
                      <span className="text-lg font-extrabold text-[#FF014F] tabular-nums">
                        {loginStats.unauthorized}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 px-4 py-3 flex items-center justify-between">
                      <span className="text-[#64707D] dark:text-[#A1A1AA]">Authorized</span>
                      <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {loginStats.authorized}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-8 relative">
                      <Search className="w-4 h-4 text-[#64707D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={loginSearch}
                        onChange={(e) => setLoginSearch(e.target.value)}
                        placeholder="Search by name, Gmail, UID, or domain..."
                        className="surface-input w-full rounded-xl pl-10 pr-3.5 py-2.5 text-[13px]"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <select
                        aria-label="Filter login attempts"
                        value={loginFilter}
                        onChange={(e) =>
                          setLoginFilter(
                            e.target.value as 'all' | 'unauthorized' | 'authorized',
                          )
                        }
                        className="surface-input w-full rounded-xl px-3.5 py-2.5 text-[13px]"
                      >
                        <option value="all">All Attempts</option>
                        <option value="unauthorized">Unauthorized Only</option>
                        <option value="authorized">Authorized Only</option>
                      </select>
                    </div>
                  </div>
                </div>

                {loginsLoading ? (
                  <div className="surface-card rounded-2xl p-12 text-center">
                    <Loader2 className="w-7 h-7 animate-spin text-[#FF014F] mx-auto" />
                    <p className="mt-3 text-[14px] text-[#64707D] dark:text-[#A1A1AA]">
                      Loading login attempts...
                    </p>
                  </div>
                ) : filteredLoginAttempts.length === 0 ? (
                  <div className="surface-card rounded-2xl p-12 text-center">
                    <ShieldCheck className="w-10 h-10 text-[#9AA5B1] mx-auto" />
                    <h3 className="mt-3 text-lg font-bold text-[#1E2125] dark:text-[#F8FAFC]">
                      No login attempts recorded yet
                    </h3>
                    <p className="mt-1 text-[13px] text-[#64707D] dark:text-[#A1A1AA] max-w-md mx-auto">
                      {loginAttempts.length === 0
                        ? 'Whenever anyone signs in with Google on the Admin login screen, their account details and timestamp will appear here.'
                        : 'Try clearing your search or status filter.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredLoginAttempts.map((attempt) => {
                      const initials = (attempt.displayName || attempt.email || '?')
                        .trim()
                        .slice(0, 2)
                        .toUpperCase();
                      const avatarFailed = failedAvatars[attempt.id];

                      return (
                        <article
                          key={attempt.id}
                          className="surface-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div className="w-11 h-11 rounded-full overflow-hidden bg-[#DCE3EA] dark:bg-[#191924] border border-white/80 dark:border-[#FF014F]/25 flex items-center justify-center shrink-0">
                              {attempt.photoURL && !avatarFailed ? (
                                <img
                                  src={attempt.photoURL}
                                  alt={attempt.displayName || attempt.email}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedAvatars((prev) => ({
                                      ...prev,
                                      [attempt.id]: true,
                                    }))
                                  }
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-[12px] font-bold text-[#FF014F]">
                                  {initials}
                                </span>
                              )}
                            </div>

                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                                <h3 className="text-[15px] font-bold text-[#1E2125] dark:text-[#F8FAFC] truncate">
                                  {attempt.displayName || 'Unnamed Google Account'}
                                </h3>
                                <span
                                  className={`inline-flex items-center gap-1 text-[12px] font-semibold ${
                                    attempt.authorized
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : 'text-[#FF014F]'
                                  }`}
                                >
                                  {attempt.authorized ? (
                                    <>
                                      <UserCheck className="w-3.5 h-3.5" />
                                      <span>Authorized</span>
                                    </>
                                  ) : (
                                    <>
                                      <UserX className="w-3.5 h-3.5" />
                                      <span>Unauthorized</span>
                                    </>
                                  )}
                                </span>
                              </div>

                              <p className="text-[13px] font-medium text-[#3C3E41] dark:text-[#D4D4D8] break-all">
                                {attempt.email}
                              </p>

                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#64707D] dark:text-[#A1A1AA] tabular-nums">
                                <span>{formatDateTime(attempt.attemptedAtMs)}</span>
                                <span aria-hidden="true">·</span>
                                <span>{summarizeUserAgent(attempt.userAgent)}</span>
                                {attempt.hostname && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{attempt.hostname}</span>
                                  </>
                                )}
                                <span aria-hidden="true">·</span>
                                <span>
                                  {attempt.emailVerified ? 'Verified Email' : 'Unverified Email'}
                                </span>
                              </div>

                              <p className="text-[11px] font-mono text-[#64707D] dark:text-[#A1A1AA] truncate">
                                UID: {attempt.uid}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                            {confirmDeleteLoginId === attempt.id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteLoginAttempt(attempt.id)}
                                  className="px-2.5 py-1.5 rounded-lg bg-[#C81E3A] text-white text-[12px] font-semibold cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteLoginId(null)}
                                  className="px-2 py-1.5 rounded-lg text-[12px] text-[#64707D] hover:text-[#1E2125] dark:hover:text-white cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteLoginId(attempt.id)}
                                title="Delete login record"
                                aria-label="Delete login record"
                                className="w-9 h-9 rounded-lg border border-[#DCE1E7] dark:border-white/10 hover:border-[#C81E3A] text-[#64707D] hover:text-[#C81E3A] flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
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

                <div className="surface-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-extrabold text-[#1E2125] dark:text-[#F8FAFC] inline-flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-[#FF014F]" />
                      <span>Admin Login Activity</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('logins')}
                      className="text-[13px] font-semibold text-[#FF014F] hover:underline cursor-pointer"
                    >
                      View Login Attempts →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[14px]">
                    <div className="rounded-xl bg-white/70 dark:bg-[#101018] p-4 border border-[#DCE1E7] dark:border-white/10">
                      <p className="text-[#64707D] dark:text-[#A1A1AA]">Total Attempts</p>
                      <p className="mt-1 text-xl font-bold text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                        {loginStats.total}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/70 dark:bg-[#101018] p-4 border border-[#DCE1E7] dark:border-white/10">
                      <p className="text-[#64707D] dark:text-[#A1A1AA]">Unauthorized</p>
                      <p className="mt-1 text-xl font-bold text-[#FF014F] tabular-nums">
                        {loginStats.unauthorized}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/70 dark:bg-[#101018] p-4 border border-[#DCE1E7] dark:border-white/10">
                      <p className="text-[#64707D] dark:text-[#A1A1AA]">Authorized</p>
                      <p className="mt-1 text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {loginStats.authorized}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECURITY & ACCESS VIEW */}
            {activeTab === 'firebase' && (
              <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                      Firebase &amp; Admin Access
                    </h2>
                    <p className="text-[13px] text-[#64707D] dark:text-[#A1A1AA] mt-0.5">
                      Cloud Firestore leads storage and Google account access controls.
                    </p>
                  </div>
                  <a
                    href={`https://console.firebase.google.com/project/${firebaseProjectId}/firestore/databases/${firebaseDatabaseId}/data`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-btn px-4 py-2 rounded-xl text-[13px] font-semibold text-[#FF014F] inline-flex items-center gap-1.5"
                  >
                    <Database className="w-3.5 h-3.5" />
                    <span>Open Firestore</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 p-4">
                    <p className="text-[#64707D] dark:text-[#A1A1AA]">Firebase Project</p>
                    <p className="mt-1 font-bold text-[#1E2125] dark:text-[#F8FAFC] break-all">
                      {firebaseProjectId}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 p-4">
                    <p className="text-[#64707D] dark:text-[#A1A1AA]">Authorized Admin Gmail</p>
                    <p className="mt-1 font-bold text-[#1E2125] dark:text-[#F8FAFC] break-all">
                      {ADMIN_EMAIL}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white/75 dark:bg-[#101018] border border-[#DCE1E7] dark:border-white/10 p-4 text-[13px] leading-relaxed text-[#3C3E41] dark:text-[#D4D4D8] space-y-2">
                  <p className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                    Server-side &amp; Client-side Protection
                  </p>
                  <p>
                    Both Firebase Authentication and Cloud Firestore Security Rules enforce that only a verified Google sign-in matching{' '}
                    <strong>{ADMIN_EMAIL}</strong> can read, update, or delete leads. Visitors can only submit new inquiries.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
