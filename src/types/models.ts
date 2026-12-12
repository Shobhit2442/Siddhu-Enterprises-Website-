export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export enum ProjectCategory {
  ROAD_CC = 'Road & CC Works',
  CANAL_IRRIGATION = 'Canal & Irrigation',
  RCC_BUILDINGS = 'RCC & Buildings',
  SPECIAL_REPAIR = 'Special Repair',
}

export enum ProjectStatus {
  COMPLETED = 'Completed',
  ONGOING = 'Ongoing',
  CERTIFIED = 'Certified',
}

export enum InquiryStatus {
  NEW = 'New',
  IN_REVIEW = 'In Review',
  QUOTED = 'Quoted',
  CLOSED = 'Closed',
}

export enum RegistrationCategory {
  DEPARTMENTAL = 'Departmental',
  STATUTORY = 'Statutory',
}

export enum ImageKey {
  ROAD = 'road',
  CANAL = 'canal',
  RCC = 'rcc',
  INTERLOCKING = 'interlocking',
  HIGHWAY = 'highway',
}

export const SERVICE_TYPE_OPTIONS = [
  'Road Construction & CC Works',
  'Canal Lining & Irrigation',
  'RCC, Earthwork & Buildings',
  'Special Repair / Tender Inquiry',
  'General Inquiry',
] as const;

export type ServiceTypeOption = (typeof SERVICE_TYPE_OPTIONS)[number];

/**
 * Verbatim validation boundaries synchronized with firebase-blueprint.json & firestore.rules.
 */
export const SCHEMA_LIMITS = {
  project: {
    titleMin: 3,
    titleMax: 140,
    departmentMin: 2,
    departmentMax: 140,
    locationMin: 2,
    locationMax: 120,
    valueDisplayMin: 2,
    valueDisplayMax: 80,
    valueLakhsMin: 0,
    valueLakhsMax: 100000,
    financialYearMin: 4,
    financialYearMax: 40,
    descriptionMax: 600,
    displayOrderMin: 0,
    displayOrderMax: 999,
  },
  financial: {
    yearMin: 7,
    yearMax: 20,
    yearPattern: /^[0-9]{4}-[0-9]{2}$/,
    turnoverMin: 0,
    turnoverMax: 100000,
    certifiedByMin: 2,
    certifiedByMax: 120,
    sortOrderMin: 0,
    sortOrderMax: 999,
  },
  registration: {
    authorityMin: 2,
    authorityMax: 120,
    statusLabelMin: 2,
    statusLabelMax: 80,
    registrationNoMax: 80,
    sortOrderMin: 0,
    sortOrderMax: 999,
  },
  inquiry: {
    nameMin: 2,
    nameMax: 100,
    organizationMax: 140,
    phoneMin: 7,
    phoneMax: 20,
    phonePattern: /^[0-9+\-\s()]{7,20}$/,
    emailMax: 120,
    locationMax: 120,
    messageMin: 10,
    messageMax: 1500,
    adminNotesMax: 1000,
  },
} as const;

export interface ProjectRecord {
  id: string;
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
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FinancialRecord {
  id: string;
  year: string;
  turnoverLakhs: number;
  certifiedBy: string;
  sortOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RegistrationRecord {
  id: string;
  authority: string;
  statusLabel: string;
  category: RegistrationCategory;
  registrationNo: string;
  sortOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface InquiryRecord {
  id: string;
  name: string;
  organization: string;
  phone: string;
  email: string;
  serviceType: ServiceTypeOption;
  location: string;
  message: string;
  status: InquiryStatus;
  adminNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}
