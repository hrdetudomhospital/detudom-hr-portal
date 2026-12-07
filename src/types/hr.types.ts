// ======================================
// =========Code ส่วนของ Hero Stats, Banner & Director Types ===============
// ======================================
export interface PersonnelStats {
  year: string;
  total: number;
  doctorsAndDentists: number;
  registeredNurses: number;
  alliedHealthAndSupport: number;
}

export interface HospitalBanner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface DirectorProfile {
  name: string;
  position: string;
  imageUrl: string;
  hospitalWebsiteUrl: string;
}

// ======================================
// =========Code ส่วนของ Recruitment & Scholarship Types ===============
// ======================================
export type RecruitmentCategory = 'temporary_staff' | 'scholarship';

export interface ScholarshipRoundCriterion {
  roundName: string;
  requirement: string;
}

export interface RecruitmentPost {
  id: string;
  category: RecruitmentCategory;
  announcedDate: string;
  title: string;
  department: string;
  employmentType: string;
  positionsCount: number;
  compensation: string;
  contractNote?: string;
  obligationNote?: string;
  applicationPeriod: string;
  deadlineIso: string;
  applicationFee: number;
  applicationMethod: 'online_or_walk_in' | 'walk_in_only';
  qualifications: string[];
  evaluationCriteria: string[];
  scholarshipRounds?: ScholarshipRoundCriterion[];
  scholarshipTimeline?: string[];
  requiredDocuments?: string[];
  isAmended: boolean;
}

// ======================================
// =========Code ส่วนของ Documents & News Types ===============
// ======================================
export type DocumentAudience = 'public' | 'internal';

export interface HrDocumentItem {
  id: string;
  title: string;
  audience: DocumentAudience;
  pdfUrl: string;
  wordUrl?: string;
  updatedAt: string;
}

export type NewsCategory = 'training' | 'circular' | 'news';

export interface HrNewsItem {
  id: string;
  category: NewsCategory;
  title: string;
  summary: string;
  content: string;
  publishedDate: string;
  eventLocation?: string;
  attachmentUrl?: string;
}

// ======================================
// =========Code ส่วนของ Exam Results Types (ข้อ 4) ===============
// ======================================
export type ExamStageType = 'eligible_list' | 'final_result';

export interface ExamResultItem {
  id: string;
  stage: ExamStageType;
  title: string;
  department: string;
  examDateTime: string;
  examLocation: string;
  publishedDate: string;
  pdfUrl?: string;
  note?: string;
}

// ======================================
// =========Code ส่วนของ Showcase Gallery & Executives Types (ข้อ 2) ===============
// ======================================
export type ShowcaseKind = 'activity' | 'executive';

export interface ShowcaseItem {
  id: string;
  kind: ShowcaseKind;
  title: string;
  subtitle: string;
  imageUrl: string;
  displayOrder: number;
}

// ======================================
// =========Code ส่วนของ Org Structure & Contact Types ===============
// ======================================
export interface OrgDivision {
  id: string;
  number: number;
  name: string;
  description: string;
}

export interface HospitalContactInfo {
  departmentName: string;
  address: string;
  phones: string[];
  fax: string;
  emails: string[];
  website: string;
}

// ======================================
// =========Code ส่วนของ Audit Log Types ===============
// ======================================
export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  targetTitle: string;
}