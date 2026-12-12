import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_FINANCIALS,
  DEFAULT_PROJECTS,
  DEFAULT_REGISTRATIONS,
} from '../data/siddhuDefaults';
import {
  FinancialRecord,
  ImageKey,
  InquiryRecord,
  InquiryStatus,
  OperationType,
  ProjectCategory,
  ProjectRecord,
  ProjectStatus,
  RegistrationCategory,
  RegistrationRecord,
  SCHEMA_LIMITS,
  ServiceTypeOption,
} from '../types/models';
import { db, handleFirestoreError } from './firebase';

function makeSafeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function clampString(value: string, max: number): string {
  return value.trim().slice(0, max);
}

// ==========================================
// Public Portfolio / Catalog Reads
// ==========================================

export async function fetchProjects(): Promise<ProjectRecord[]> {
  const path = 'projects';
  try {
    const q = query(
      collection(db, path),
      where('displayOrder', '>=', 0),
      orderBy('displayOrder', 'asc'),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProjectRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchFinancials(): Promise<FinancialRecord[]> {
  const path = 'financials';
  try {
    const q = query(
      collection(db, path),
      where('sortOrder', '>=', 0),
      orderBy('sortOrder', 'asc'),
      limit(30),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FinancialRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchRegistrations(): Promise<RegistrationRecord[]> {
  const path = 'registrations';
  try {
    const q = query(
      collection(db, path),
      where('sortOrder', '>=', 0),
      orderBy('sortOrder', 'asc'),
      limit(30),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RegistrationRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ==========================================
// Public Tender / Project Inquiry Submission
// ==========================================

export interface NewInquiryInput {
  name: string;
  organization: string;
  phone: string;
  email: string;
  serviceType: ServiceTypeOption;
  location: string;
  message: string;
}

export function validateInquiryInput(input: NewInquiryInput): string | null {
  const lim = SCHEMA_LIMITS.inquiry;
  const name = input.name.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();
  const email = input.email.trim();

  if (name.length < lim.nameMin || name.length > lim.nameMax) {
    return `Please enter your full name (${lim.nameMin}–${lim.nameMax} characters).`;
  }
  if (!lim.phonePattern.test(phone)) {
    return 'Please enter a valid 10-digit phone number.';
  }
  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Please enter a valid email address or leave it blank.';
  }
  if (message.length < lim.messageMin || message.length > lim.messageMax) {
    return `Please provide project or tender details (${lim.messageMin}–${lim.messageMax} characters).`;
  }
  return null;
}

export async function submitPublicInquiry(input: NewInquiryInput): Promise<string> {
  const lim = SCHEMA_LIMITS.inquiry;
  const id = makeSafeDocId('inq');
  const path = `inquiries/${id}`;

  try {
    await setDoc(doc(db, 'inquiries', id), {
      name: clampString(input.name, lim.nameMax),
      organization: clampString(input.organization, lim.organizationMax),
      phone: clampString(input.phone, lim.phoneMax),
      email: clampString(input.email, lim.emailMax),
      serviceType: input.serviceType,
      location: clampString(input.location, lim.locationMax),
      message: clampString(input.message, lim.messageMax),
      status: InquiryStatus.NEW,
      adminNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ==========================================
// Admin Operations (Verified Admin Only)
// ==========================================

export async function fetchAllInquiries(): Promise<InquiryRecord[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InquiryRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryAdmin(
  inquiryId: string,
  status: InquiryStatus,
  adminNotes: string,
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      adminNotes: clampString(adminNotes, SCHEMA_LIMITS.inquiry.adminNotesMax),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryAdmin(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface ProjectInput {
  title: string;
  department: string;
  category: ProjectCategory;
  location: string;
  valueDisplay: string;
  valueLakhs: number;
  financialYear: string;
  status: ProjectStatus;
  description: string;
  imageKey: ImageKey;
  displayOrder: number;
}

export async function saveProjectAdmin(
  input: ProjectInput,
  existingId?: string,
): Promise<string> {
  const lim = SCHEMA_LIMITS.project;
  const id = existingId || makeSafeDocId('proj');
  const path = `projects/${id}`;
  const payload = {
    title: clampString(input.title, lim.titleMax),
    department: clampString(input.department, lim.departmentMax),
    category: input.category,
    location: clampString(input.location, lim.locationMax),
    valueDisplay: clampString(input.valueDisplay, lim.valueDisplayMax),
    valueLakhs: Math.min(lim.valueLakhsMax, Math.max(lim.valueLakhsMin, Number(input.valueLakhs) || 0)),
    financialYear: clampString(input.financialYear, lim.financialYearMax),
    status: input.status,
    description: clampString(input.description, lim.descriptionMax),
    imageKey: input.imageKey,
    displayOrder: Math.min(lim.displayOrderMax, Math.max(lim.displayOrderMin, Math.round(Number(input.displayOrder) || 0))),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'projects', id), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'projects', id), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteProjectAdmin(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface FinancialInput {
  year: string;
  turnoverLakhs: number;
  certifiedBy: string;
  sortOrder: number;
}

export async function saveFinancialAdmin(
  input: FinancialInput,
  existingId?: string,
): Promise<string> {
  const lim = SCHEMA_LIMITS.financial;
  const id = existingId || makeSafeDocId('fy');
  const path = `financials/${id}`;
  const payload = {
    year: clampString(input.year, lim.yearMax),
    turnoverLakhs: Math.min(lim.turnoverMax, Math.max(lim.turnoverMin, Number(input.turnoverLakhs) || 0)),
    certifiedBy: clampString(input.certifiedBy, lim.certifiedByMax),
    sortOrder: Math.min(lim.sortOrderMax, Math.max(lim.sortOrderMin, Math.round(Number(input.sortOrder) || 0))),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'financials', id), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'financials', id), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteFinancialAdmin(financialId: string): Promise<void> {
  const path = `financials/${financialId}`;
  try {
    await deleteDoc(doc(db, 'financials', financialId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface RegistrationInput {
  authority: string;
  statusLabel: string;
  category: RegistrationCategory;
  registrationNo: string;
  sortOrder: number;
}

export async function saveRegistrationAdmin(
  input: RegistrationInput,
  existingId?: string,
): Promise<string> {
  const lim = SCHEMA_LIMITS.registration;
  const id = existingId || makeSafeDocId('reg');
  const path = `registrations/${id}`;
  const payload = {
    authority: clampString(input.authority, lim.authorityMax),
    statusLabel: clampString(input.statusLabel, lim.statusLabelMax),
    category: input.category,
    registrationNo: clampString(input.registrationNo, lim.registrationNoMax),
    sortOrder: Math.min(lim.sortOrderMax, Math.max(lim.sortOrderMin, Math.round(Number(input.sortOrder) || 0))),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'registrations', id), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'registrations', id), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteRegistrationAdmin(registrationId: string): Promise<void> {
  const path = `registrations/${registrationId}`;
  try {
    await deleteDoc(doc(db, 'registrations', registrationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Explicit admin-triggered one-time sync of baseline Canva records into Firestore.
 */
export async function seedBaselineRecordsAdmin(): Promise<{
  projects: number;
  financials: number;
  registrations: number;
}> {
  const path = 'batch/baseline-seed';
  try {
    const batch = writeBatch(db);
    const now = serverTimestamp();

    for (const p of DEFAULT_PROJECTS) {
      const { id, ...rest } = p;
      batch.set(doc(db, 'projects', id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const f of DEFAULT_FINANCIALS) {
      const { id, ...rest } = f;
      batch.set(doc(db, 'financials', id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const r of DEFAULT_REGISTRATIONS) {
      const { id, ...rest } = r;
      batch.set(doc(db, 'registrations', id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    await batch.commit();
    return {
      projects: DEFAULT_PROJECTS.length,
      financials: DEFAULT_FINANCIALS.length,
      registrations: DEFAULT_REGISTRATIONS.length,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
