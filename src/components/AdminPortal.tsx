import React, { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Database,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { signInWithGoogle, signOutAdmin } from '../lib/firebase';
import {
  deleteFinancialAdmin,
  deleteInquiryAdmin,
  deleteProjectAdmin,
  deleteRegistrationAdmin,
  fetchAllInquiries,
  saveFinancialAdmin,
  saveProjectAdmin,
  saveRegistrationAdmin,
  seedBaselineRecordsAdmin,
  updateInquiryAdmin,
} from '../lib/firestoreService';
import {
  FinancialRecord,
  ImageKey,
  InquiryRecord,
  InquiryStatus,
  ProjectCategory,
  ProjectRecord,
  ProjectStatus,
  RegistrationCategory,
  RegistrationRecord,
  SCHEMA_LIMITS,
} from '../types/models';

interface AdminPortalProps {
  user: User | null;
  authReady: boolean;
  dbProjects: ProjectRecord[];
  dbFinancials: FinancialRecord[];
  dbRegistrations: RegistrationRecord[];
  onRefreshPublicData: () => Promise<void>;
}

type AdminTab = 'inquiries' | 'projects' | 'financials' | 'registrations';

const AUTHORIZED_EMAILS = [
  'shobhitsaini117@gmail.com',
  'siddhuenterprises.gajraula@gmail.com',
];

export function AdminPortal({
  user,
  authReady,
  dbProjects,
  dbFinancials,
  dbRegistrations,
  onRefreshPublicData,
}: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<string>('All');
  const [editingInquiryId, setEditingInquiryId] = useState<string | null>(null);
  const [inquiryStatusDraft, setInquiryStatusDraft] = useState<InquiryStatus>(
    InquiryStatus.IN_REVIEW,
  );
  const [inquiryNotesDraft, setInquiryNotesDraft] = useState('');

  // Project form state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projDept, setProjDept] = useState('');
  const [projCat, setProjCat] = useState<ProjectCategory>(ProjectCategory.ROAD_CC);
  const [projLocation, setProjLocation] = useState('Amroha, Uttar Pradesh');
  const [projValueDisplay, setProjValueDisplay] = useState('');
  const [projValueLakhs, setProjValueLakhs] = useState('25');
  const [projYear, setProjYear] = useState('FY 2024-25');
  const [projStatus, setProjStatus] = useState<ProjectStatus>(ProjectStatus.COMPLETED);
  const [projImageKey, setProjImageKey] = useState<ImageKey>(ImageKey.ROAD);
  const [projOrder, setProjOrder] = useState('1');
  const [projDesc, setProjDesc] = useState('');

  // Financial form state
  const [editingFinId, setEditingFinId] = useState<string | null>(null);
  const [finYear, setFinYear] = useState('');
  const [finTurnover, setFinTurnover] = useState('');
  const [finCert, setFinCert] = useState('Chartered Accountants');
  const [finOrder, setFinOrder] = useState('7');

  // Registration form state
  const [editingRegId, setEditingRegId] = useState<string | null>(null);
  const [regAuthority, setRegAuthority] = useState('');
  const [regStatusLabel, setRegStatusLabel] = useState('Class A Registered');
  const [regCategory, setRegCategory] = useState<RegistrationCategory>(
    RegistrationCategory.DEPARTMENTAL,
  );
  const [regNo, setRegNo] = useState('');
  const [regOrder, setRegOrder] = useState('7');

  const isAuthorizedAdmin =
    Boolean(user?.emailVerified) &&
    Boolean(user?.email && AUTHORIZED_EMAILS.includes(user.email.toLowerCase()));

  const loadInquiries = useCallback(async () => {
    if (!isAuthorizedAdmin) return;
    setInquiriesLoading(true);
    try {
      const rows = await fetchAllInquiries();
      setInquiries(rows);
    } catch {
      setAuthError('Unable to load inquiries. Verify admin permissions in Firestore rules.');
    } finally {
      setInquiriesLoading(false);
    }
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (authReady && isAuthorizedAdmin) {
      loadInquiries();
    }
  }, [authReady, isAuthorizedAdmin, loadInquiries]);

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 5000);
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google sign-in was cancelled or blocked.',
      );
    }
  };

  const handleSeedBaseline = async () => {
    setBusy(true);
    setAuthError(null);
    try {
      const counts = await seedBaselineRecordsAdmin();
      await onRefreshPublicData();
      showNotice(
        `Synced ${counts.projects} projects, ${counts.financials} financial years, and ${counts.registrations} registrations to Firestore.`,
      );
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to sync baseline data.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveInquiry = async (id: string) => {
    setBusy(true);
    setAuthError(null);
    try {
      await updateInquiryAdmin(id, inquiryStatusDraft, inquiryNotesDraft);
      setEditingInquiryId(null);
      await loadInquiries();
      showNotice('Inquiry status and notes updated.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to update inquiry.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setBusy(true);
    try {
      await deleteInquiryAdmin(id);
      await loadInquiries();
      showNotice('Inquiry removed from records.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to delete inquiry.');
    } finally {
      setBusy(false);
    }
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjTitle('');
    setProjDept('');
    setProjCat(ProjectCategory.ROAD_CC);
    setProjLocation('Amroha, Uttar Pradesh');
    setProjValueDisplay('');
    setProjValueLakhs('25');
    setProjYear('FY 2024-25');
    setProjStatus(ProjectStatus.COMPLETED);
    setProjImageKey(ImageKey.ROAD);
    setProjOrder(String(dbProjects.length + 1));
    setProjDesc('');
  };

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (projTitle.trim().length < 3 || projDept.trim().length < 2) {
      setAuthError('Please enter a valid project title and client department.');
      return;
    }
    setBusy(true);
    setAuthError(null);
    try {
      await saveProjectAdmin(
        {
          title: projTitle,
          department: projDept,
          category: projCat,
          location: projLocation || 'Amroha, U.P.',
          valueDisplay: projValueDisplay || `Rs. ${projValueLakhs} Lakh`,
          valueLakhs: Number(projValueLakhs) || 0,
          financialYear: projYear || 'FY 2024-25',
          status: projStatus,
          description: projDesc,
          imageKey: projImageKey,
          displayOrder: Number(projOrder) || 1,
        },
        editingProjectId || undefined,
      );
      resetProjectForm();
      await onRefreshPublicData();
      showNotice(editingProjectId ? 'Project updated in Firestore.' : 'New project published.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not save project.');
    } finally {
      setBusy(false);
    }
  };

  const startEditProject = (p: ProjectRecord) => {
    setEditingProjectId(p.id);
    setProjTitle(p.title);
    setProjDept(p.department);
    setProjCat(p.category);
    setProjLocation(p.location);
    setProjValueDisplay(p.valueDisplay);
    setProjValueLakhs(String(p.valueLakhs));
    setProjYear(p.financialYear);
    setProjStatus(p.status);
    setProjImageKey(p.imageKey);
    setProjOrder(String(p.displayOrder));
    setProjDesc(p.description);
  };

  const handleSubmitFinancial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!SCHEMA_LIMITS.financial.yearPattern.test(finYear.trim())) {
      setAuthError('Financial year must match YYYY-YY format (e.g., 2020-21).');
      return;
    }
    setBusy(true);
    setAuthError(null);
    try {
      await saveFinancialAdmin(
        {
          year: finYear.trim(),
          turnoverLakhs: Number(finTurnover) || 0,
          certifiedBy: finCert.trim() || 'Chartered Accountants',
          sortOrder: Number(finOrder) || dbFinancials.length + 1,
        },
        editingFinId || undefined,
      );
      setEditingFinId(null);
      setFinYear('');
      setFinTurnover('');
      setFinOrder(String(dbFinancials.length + 2));
      await onRefreshPublicData();
      showNotice('Financial turnover record saved.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not save financial record.');
    } finally {
      setBusy(false);
    }
  };

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (regAuthority.trim().length < 2 || regStatusLabel.trim().length < 2) {
      setAuthError('Please enter authority name and registration status.');
      return;
    }
    setBusy(true);
    setAuthError(null);
    try {
      await saveRegistrationAdmin(
        {
          authority: regAuthority,
          statusLabel: regStatusLabel,
          category: regCategory,
          registrationNo: regNo,
          sortOrder: Number(regOrder) || dbRegistrations.length + 1,
        },
        editingRegId || undefined,
      );
      setEditingRegId(null);
      setRegAuthority('');
      setRegStatusLabel('Registered');
      setRegNo('');
      setRegOrder(String(dbRegistrations.length + 2));
      await onRefreshPublicData();
      showNotice('Registration record saved.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not save registration.');
    } finally {
      setBusy(false);
    }
  };

  if (!authReady) {
    return (
      <main className="min-h-[75vh] bg-[#F3F5F8] flex items-center justify-center p-6">
        <p className="text-sm text-[#5B6B80]">Checking authentication status...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-[78vh] bg-[#F3F5F8] py-20 px-5 sm:px-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-white border border-[#DCE3EC] p-8 sm:p-10">
          <p className="text-xs font-semibold text-[#8E6A1E] mb-2">
            Siddhu Enterprises · Backend Desk
          </p>
          <h1 className="text-2xl font-bold text-[#14284A] mb-3">
            Admin Portal Sign In
          </h1>
          <p className="text-sm text-[#4E5E73] leading-relaxed mb-7">
            Sign in with your authorized Google account to manage tender inquiries, completed
            projects, CA-certified financial records, and departmental registrations.
          </p>

          {authError && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-xs text-red-800">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#14284A] hover:bg-[#1F3A5F] transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Sign in with Google
          </button>
        </div>
      </main>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <main className="min-h-[78vh] bg-[#F3F5F8] py-20 px-5 sm:px-8 flex items-center justify-center">
        <div className="max-w-lg w-full bg-white border border-[#DCE3EC] p-8 sm:p-10">
          <p className="text-xs font-semibold text-red-700 mb-2">Restricted Backend Access</p>
          <h1 className="text-2xl font-bold text-[#14284A] mb-3">
            Account Not Authorized
          </h1>
          <p className="text-sm text-[#4E5E73] leading-relaxed mb-6">
            Signed in as <span className="font-mono text-[#14284A]">{user.email}</span>. Admin
            write access and client inquiry records are restricted exclusively to verified
            Siddhu Enterprises administrators.
          </p>
          <button
            type="button"
            onClick={() => signOutAdmin()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14284A] hover:bg-[#1F3A5F] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out &amp; Switch Account
          </button>
        </div>
      </main>
    );
  }

  const filteredInquiries =
    inquiryStatusFilter === 'All'
      ? inquiries
      : inquiries.filter((i) => i.status === inquiryStatusFilter);

  const needsSeed =
    dbProjects.length === 0 || dbFinancials.length === 0 || dbRegistrations.length === 0;

  return (
    <main className="min-h-screen bg-[#F3F5F8] py-10 px-5 sm:px-8">
      <div className="max-w-[1240px] mx-auto space-y-8">
        {/* Top Admin Header Strip */}
        <div className="bg-white border border-[#DCE3EC] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#8E6A1E] mb-1">
              Siddhu Enterprises · Live Firestore Backend
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#14284A] tracking-tight">
              Operations &amp; Content Desk
            </h1>
            <p className="text-xs text-[#5B6B80] mt-1">
              Signed in as <span className="font-mono text-[#14284A]">{user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                await Promise.all([onRefreshPublicData(), loadInquiries()]);
                showNotice('Refreshed live records from Firestore.');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#14284A] border border-[#DCE3EC] bg-white hover:bg-[#F3F5F8] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh Data
            </button>

            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#14284A] hover:bg-[#1F3A5F] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* One-Click Baseline Sync Banner when collections are empty */}
        {needsSeed && (
          <div className="bg-[#14284A] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">
                Initialize Live Database Collections
              </p>
              <p className="text-xs text-white/75 mt-1">
                Your Firestore database is freshly provisioned. Sync Siddhu Enterprises&apos; 6
                baseline projects, 6 audited financial years, and 6 registrations into Firestore
                so you can edit or expand them live.
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={handleSeedBaseline}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0E1D37] bg-[#D6A94A] hover:bg-[#e2b960] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Database className="w-4 h-4" />
              {busy ? 'Syncing Records...' : 'Sync Baseline Records'}
            </button>
          </div>
        )}

        {/* Notifications */}
        {actionNotice && (
          <div className="p-4 bg-[#E6ECF4] border border-[#1F3A5F]/25 text-sm text-[#14284A] font-medium">
            {actionNotice}
          </div>
        )}
        {authError && (
          <div role="alert" className="p-4 bg-red-50 border border-red-200 text-sm text-red-800">
            {authError}
          </div>
        )}

        {/* KPI Summary Row */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#DCE3EC] p-5">
            <dt className="text-xs text-[#5B6B80]">Total Inquiries</dt>
            <dd className="text-2xl font-bold font-mono tabular-nums text-[#14284A] mt-1">
              {inquiries.length}
            </dd>
            <p className="text-xs text-[#8E6A1E] mt-1 font-mono tabular-nums">
              {inquiries.filter((i) => i.status === InquiryStatus.NEW).length} awaiting review
            </p>
          </div>
          <div className="bg-white border border-[#DCE3EC] p-5">
            <dt className="text-xs text-[#5B6B80]">Database Projects</dt>
            <dd className="text-2xl font-bold font-mono tabular-nums text-[#14284A] mt-1">
              {dbProjects.length}
            </dd>
            <p className="text-xs text-[#5B6B80] mt-1">Live portfolio entries</p>
          </div>
          <div className="bg-white border border-[#DCE3EC] p-5">
            <dt className="text-xs text-[#5B6B80]">Audited Years</dt>
            <dd className="text-2xl font-bold font-mono tabular-nums text-[#14284A] mt-1">
              {dbFinancials.length}
            </dd>
            <p className="text-xs text-[#5B6B80] mt-1">Turnover chart records</p>
          </div>
          <div className="bg-white border border-[#DCE3EC] p-5">
            <dt className="text-xs text-[#5B6B80]">Registrations</dt>
            <dd className="text-2xl font-bold font-mono tabular-nums text-[#14284A] mt-1">
              {dbRegistrations.length}
            </dd>
            <p className="text-xs text-[#5B6B80] mt-1">Departmental &amp; statutory</p>
          </div>
        </dl>

        {/* Functional Tab Switcher */}
        <div
          role="tablist"
          aria-label="Admin Backend Sections"
          className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#DCE3EC]"
        >
          {(
            [
              { id: 'inquiries', label: `Tender Inquiries (${inquiries.length})` },
              { id: 'projects', label: `Projects (${dbProjects.length})` },
              { id: 'financials', label: `Financial Turnover (${dbFinancials.length})` },
              { id: 'registrations', label: `Registrations (${dbRegistrations.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#14284A] text-white'
                  : 'text-[#4E5E73] hover:text-[#14284A] hover:bg-[#F3F5F8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: TENDER INQUIRIES */}
        {activeTab === 'inquiries' && (
          <section className="bg-white border border-[#DCE3EC] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EC] mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#14284A]">
                  Incoming Tender &amp; Project Inquiries
                </h2>
                <p className="text-xs text-[#5B6B80] mt-1">
                  Submitted via the public Contact form and stored privately in Firestore.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F5F8] border border-[#DCE3EC]">
                {['All', ...Object.values(InquiryStatus)].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setInquiryStatusFilter(st)}
                    className={`px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap ${
                      inquiryStatusFilter === st
                        ? 'bg-[#14284A] text-white'
                        : 'text-[#4E5E73] hover:text-[#14284A]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {inquiriesLoading ? (
              <p className="text-sm text-[#5B6B80] py-8">Loading inquiries...</p>
            ) : filteredInquiries.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-[#C9D3E0]">
                <p className="text-sm font-medium text-[#14284A]">
                  No inquiries found in this status view.
                </p>
                <p className="text-xs text-[#5B6B80] mt-1">
                  Submissions from the public website contact form will appear here immediately.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#DCE3EC]">
                {filteredInquiries.map((inq) => {
                  const isEditing = editingInquiryId === inq.id;
                  return (
                    <div key={inq.id} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="space-y-1.5 max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B6B80]">
                            <span className="font-semibold text-[#8E6A1E]">{inq.status}</span>
                            <span aria-hidden="true">·</span>
                            <span>{inq.serviceType}</span>
                            {inq.location && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{inq.location}</span>
                              </>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-[#14284A]">
                            {inq.name}
                            {inq.organization ? ` — ${inq.organization}` : ''}
                          </h3>
                          <p className="text-xs font-mono text-[#2B3A4F]">
                            Phone: {inq.phone}
                            {inq.email ? `  ·  Email: ${inq.email}` : ''}
                          </p>
                          <p className="text-sm text-[#4E5E73] leading-relaxed pt-1">
                            {inq.message}
                          </p>
                          {inq.adminNotes && !isEditing && (
                            <p className="text-xs text-[#1F3A5F] bg-[#F3F5F8] p-2.5 mt-2">
                              Office Note: {inq.adminNotes}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingInquiryId(isEditing ? null : inq.id);
                              setInquiryStatusDraft(inq.status);
                              setInquiryNotesDraft(inq.adminNotes || '');
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#14284A] border border-[#DCE3EC] hover:bg-[#F3F5F8] cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            {isEditing ? 'Cancel' : 'Update'}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleDeleteInquiry(inq.id)}
                            aria-label={`Delete inquiry from ${inq.name}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 border border-red-200 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="mt-4 p-4 bg-[#F3F5F8] border border-[#DCE3EC] grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                          <div className="sm:col-span-3">
                            <label className="block text-xs font-semibold text-[#14284A] mb-1">
                              Status
                            </label>
                            <select
                              value={inquiryStatusDraft}
                              onChange={(e) =>
                                setInquiryStatusDraft(e.target.value as InquiryStatus)
                              }
                              className="w-full bg-white border border-[#C9D3E0] px-3 py-2 text-xs text-[#14284A]"
                            >
                              {Object.values(InquiryStatus).map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-7">
                            <label className="block text-xs font-semibold text-[#14284A] mb-1">
                              Internal Office Notes
                            </label>
                            <input
                              type="text"
                              maxLength={SCHEMA_LIMITS.inquiry.adminNotesMax}
                              value={inquiryNotesDraft}
                              onChange={(e) => setInquiryNotesDraft(e.target.value)}
                              placeholder="Site visit date, tender estimate note, follow-up status..."
                              className="w-full bg-white border border-[#C9D3E0] px-3 py-2 text-xs text-[#14284A]"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleSaveInquiry(inq.id)}
                              className="w-full px-4 py-2 text-xs font-semibold text-white bg-[#14284A] hover:bg-[#1F3A5F] cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: PROJECTS MANAGEMENT */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSubmitProject}
              className="lg:col-span-5 bg-white border border-[#DCE3EC] p-6 space-y-4 self-start"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#14284A]">
                  {editingProjectId ? 'Edit Project Record' : 'Add New Project'}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={resetProjectForm}
                    className="text-xs text-[#8E6A1E] underline cursor-pointer"
                  >
                    New Entry
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={SCHEMA_LIMITS.project.titleMax}
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="e.g., CC Road & Drain, Hasanpur Link"
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Client Department / Agency *
                </label>
                <input
                  type="text"
                  required
                  maxLength={SCHEMA_LIMITS.project.departmentMax}
                  value={projDept}
                  onChange={(e) => setProjDept(e.target.value)}
                  placeholder="e.g., PWD Construction Division, Amroha"
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Category
                  </label>
                  <select
                    value={projCat}
                    onChange={(e) => setProjCat(e.target.value as ProjectCategory)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-xs text-[#14284A]"
                  >
                    {Object.values(ProjectCategory).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Status
                  </label>
                  <select
                    value={projStatus}
                    onChange={(e) => setProjStatus(e.target.value as ProjectStatus)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-xs text-[#14284A]"
                  >
                    {Object.values(ProjectStatus).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Display Value *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={SCHEMA_LIMITS.project.valueDisplayMax}
                    value={projValueDisplay}
                    onChange={(e) => setProjValueDisplay(e.target.value)}
                    placeholder="Rs. 45.20 Lakh"
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Numeric Value (Lakh)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    value={projValueLakhs}
                    onChange={(e) => setProjValueLakhs(e.target.value)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm font-mono text-[#14284A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Financial Year *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={SCHEMA_LIMITS.project.financialYearMax}
                    value={projYear}
                    onChange={(e) => setProjYear(e.target.value)}
                    placeholder="FY 2024-25"
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={SCHEMA_LIMITS.project.locationMax}
                    value={projLocation}
                    onChange={(e) => setProjLocation(e.target.value)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Photo Theme
                  </label>
                  <select
                    value={projImageKey}
                    onChange={(e) => setProjImageKey(e.target.value as ImageKey)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-xs text-[#14284A]"
                  >
                    <option value={ImageKey.ROAD}>CC Road &amp; Drains</option>
                    <option value={ImageKey.INTERLOCKING}>Interlocking Tiles</option>
                    <option value={ImageKey.CANAL}>Canal Lining</option>
                    <option value={ImageKey.RCC}>RCC &amp; Building</option>
                    <option value={ImageKey.HIGHWAY}>Highway &amp; Repair</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={projOrder}
                    onChange={(e) => setProjOrder(e.target.value)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm font-mono text-[#14284A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Scope Summary
                </label>
                <textarea
                  rows={3}
                  maxLength={SCHEMA_LIMITS.project.descriptionMax}
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Brief engineering scope and departmental certification notes..."
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#14284A] hover:bg-[#1F3A5F] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {editingProjectId ? 'Update Project' : 'Publish Project'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#DCE3EC] p-6">
              <h2 className="text-lg font-bold text-[#14284A] mb-4">
                Live Firestore Projects ({dbProjects.length})
              </h2>
              {dbProjects.length === 0 ? (
                <p className="text-sm text-[#5B6B80] py-8">
                  No projects stored in Firestore yet. Click &ldquo;Sync Baseline Records&rdquo;
                  above or add a project using the form.
                </p>
              ) : (
                <div className="divide-y divide-[#DCE3EC]">
                  {dbProjects.map((p) => (
                    <div
                      key={p.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-xs text-[#8E6A1E]">
                          #{p.displayOrder} · {p.category} · {p.status}
                        </p>
                        <h3 className="text-sm font-bold text-[#14284A] mt-0.5">{p.title}</h3>
                        <p className="text-xs text-[#5B6B80]">
                          {p.department} · <span className="font-mono">{p.valueDisplay}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditProject(p)}
                          className="px-3 py-1.5 text-xs font-medium text-[#14284A] border border-[#DCE3EC] hover:bg-[#F3F5F8] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await deleteProjectAdmin(p.id);
                              await onRefreshPublicData();
                              showNotice('Project deleted.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-red-700 border border-red-200 hover:bg-red-50 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: FINANCIAL TURNOVER */}
        {activeTab === 'financials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSubmitFinancial}
              className="lg:col-span-5 bg-white border border-[#DCE3EC] p-6 space-y-4 self-start"
            >
              <h2 className="text-lg font-bold text-[#14284A]">
                {editingFinId ? 'Edit Turnover Year' : 'Add Audited Turnover Year'}
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Financial Year (YYYY-YY) *
                </label>
                <input
                  type="text"
                  required
                  value={finYear}
                  onChange={(e) => setFinYear(e.target.value)}
                  placeholder="2020-21"
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm font-mono text-[#14284A]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Turnover (Rs. Lakh) *
                  </label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    min={0}
                    value={finTurnover}
                    onChange={(e) => setFinTurnover(e.target.value)}
                    placeholder="385"
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm font-mono text-[#14284A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={finOrder}
                    onChange={(e) => setFinOrder(e.target.value)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm font-mono text-[#14284A]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Certified By
                </label>
                <input
                  type="text"
                  value={finCert}
                  onChange={(e) => setFinCert(e.target.value)}
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full px-5 py-2.5 text-sm font-semibold text-white bg-[#14284A] hover:bg-[#1F3A5F] cursor-pointer"
              >
                {editingFinId ? 'Update Financial Year' : 'Save Financial Year'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#DCE3EC] p-6">
              <h2 className="text-lg font-bold text-[#14284A] mb-4">
                Live Turnover Records ({dbFinancials.length})
              </h2>
              {dbFinancials.length === 0 ? (
                <p className="text-sm text-[#5B6B80] py-8">
                  No turnover records stored in Firestore yet.
                </p>
              ) : (
                <div className="divide-y divide-[#DCE3EC]">
                  {dbFinancials.map((f) => (
                    <div
                      key={f.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-bold font-mono tabular-nums text-[#14284A]">
                          FY {f.year} — Rs. {f.turnoverLakhs} Lakh
                        </p>
                        <p className="text-xs text-[#5B6B80]">
                          Order #{f.sortOrder} · {f.certifiedBy}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingFinId(f.id);
                            setFinYear(f.year);
                            setFinTurnover(String(f.turnoverLakhs));
                            setFinCert(f.certifiedBy);
                            setFinOrder(String(f.sortOrder));
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-[#14284A] border border-[#DCE3EC] hover:bg-[#F3F5F8] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await deleteFinancialAdmin(f.id);
                              await onRefreshPublicData();
                              showNotice('Financial record deleted.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-red-700 border border-red-200 hover:bg-red-50 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: REGISTRATIONS */}
        {activeTab === 'registrations' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSubmitRegistration}
              className="lg:col-span-5 bg-white border border-[#DCE3EC] p-6 space-y-4 self-start"
            >
              <h2 className="text-lg font-bold text-[#14284A]">
                {editingRegId ? 'Edit Registration' : 'Add Registration / Compliance'}
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Issuing Authority *
                </label>
                <input
                  type="text"
                  required
                  value={regAuthority}
                  onChange={(e) => setRegAuthority(e.target.value)}
                  placeholder="e.g., PWD Moradabad Zone"
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Enlistment Status *
                </label>
                <input
                  type="text"
                  required
                  value={regStatusLabel}
                  onChange={(e) => setRegStatusLabel(e.target.value)}
                  placeholder="Class A Registered"
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Category
                  </label>
                  <select
                    value={regCategory}
                    onChange={(e) =>
                      setRegCategory(e.target.value as RegistrationCategory)
                    }
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-xs text-[#14284A]"
                  >
                    <option value={RegistrationCategory.DEPARTMENTAL}>Departmental</option>
                    <option value={RegistrationCategory.STATUTORY}>Statutory</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#14284A] mb-1">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={regOrder}
                    onChange={(e) => setRegOrder(e.target.value)}
                    className="w-full border border-[#C9D3E0] px-3 py-2 text-sm font-mono text-[#14284A]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#14284A] mb-1">
                  Reference / Note
                </label>
                <input
                  type="text"
                  value={regNo}
                  onChange={(e) => setRegNo(e.target.value)}
                  placeholder="Optional reference label"
                  className="w-full border border-[#C9D3E0] px-3 py-2 text-sm text-[#14284A]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full px-5 py-2.5 text-sm font-semibold text-white bg-[#14284A] hover:bg-[#1F3A5F] cursor-pointer"
              >
                {editingRegId ? 'Update Registration' : 'Save Registration'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#DCE3EC] p-6">
              <h2 className="text-lg font-bold text-[#14284A] mb-4">
                Live Registrations ({dbRegistrations.length})
              </h2>
              {dbRegistrations.length === 0 ? (
                <p className="text-sm text-[#5B6B80] py-8">
                  No registrations stored in Firestore yet.
                </p>
              ) : (
                <div className="divide-y divide-[#DCE3EC]">
                  {dbRegistrations.map((r) => (
                    <div
                      key={r.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-xs text-[#8E6A1E]">
                          #{r.sortOrder} · {r.category}
                        </p>
                        <p className="text-sm font-bold text-[#14284A]">{r.authority}</p>
                        <p className="text-xs font-mono text-[#5B6B80]">
                          {r.statusLabel}
                          {r.registrationNo ? ` · ${r.registrationNo}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingRegId(r.id);
                            setRegAuthority(r.authority);
                            setRegStatusLabel(r.statusLabel);
                            setRegCategory(r.category);
                            setRegNo(r.registrationNo);
                            setRegOrder(String(r.sortOrder));
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-[#14284A] border border-[#DCE3EC] hover:bg-[#F3F5F8] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await deleteRegistrationAdmin(r.id);
                              await onRefreshPublicData();
                              showNotice('Registration deleted.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-red-700 border border-red-200 hover:bg-red-50 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
