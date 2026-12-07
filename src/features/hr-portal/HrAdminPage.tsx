// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Database,
  HardDrive,
  CalendarClock,
  AlertTriangle,
  FileText,
  Briefcase,
  History,
  Save,
  X,
  RotateCcw,
  GraduationCap,
  Newspaper,
  ClipboardCheck,
  Image as ImageIcon,
} from 'lucide-react';
import styles from './HrAdminPage.module.css';
import type {
  RecruitmentPost,
  RecruitmentCategory,
  HrDocumentItem,
  DocumentAudience,
  AuditLogEntry,
  ScholarshipRoundCriterion,
  HrNewsItem,
  NewsCategory,
  ExamResultItem,
  ExamStageType,
  ShowcaseItem,
  ShowcaseKind,
} from '../../types/hr.types';
import { isSupabaseConfigured } from '../../services/supabaseClient';
import {
  saveRecruitmentPost,
  deleteRecruitmentPost,
  saveHrDocument,
  deleteHrDocument,
  saveHrNewsItem,
  deleteHrNewsItem,
  saveExamResult,
  deleteExamResult,
  saveShowcaseItem,
  deleteShowcaseItem,
  appendAuditLog,
  uploadHrFileToStorage,
} from '../../services/hrDataService';
import {
  isPostExpired,
  formatThaiShortDate,
  getTodayIso,
} from '../../utils/dateHelper';

interface HrAdminPageProps {
  posts: RecruitmentPost[];
  documents: HrDocumentItem[];
  newsList: HrNewsItem[];
  examResults: ExamResultItem[];
  showcaseItems: ShowcaseItem[];
  auditLogs: AuditLogEntry[];
  referenceDateIso: string;
  onChangeReferenceDate: (newDateIso: string) => void;
  onUpdatePosts: (updated: RecruitmentPost[]) => void;
  onUpdateDocuments: (updated: HrDocumentItem[]) => void;
  onUpdateNews: (updated: HrNewsItem[]) => void;
  onUpdateExamResults: (updated: ExamResultItem[]) => void;
  onUpdateShowcaseItems: (updated: ShowcaseItem[]) => void;
  onUpdateAuditLogs: (updated: AuditLogEntry[]) => void;
  onBackToSite: () => void;
}

type AdminTabKey =
  | 'posts'
  | 'documents'
  | 'news'
  | 'exams'
  | 'showcase'
  | 'logs';

// ======================================
// =========Code ส่วนของ Form Default States ===============
// ======================================
const DEFAULT_SCHOLARSHIP_ROUNDS: ScholarshipRoundCriterion[] = [
  {
    roundName: 'รอบที่ 1 Portfolio',
    requirement:
      'กำลังเรียน ม.6 GPAX 5 เทอม ≥ 3.25 และ GPA กลุ่มสาระวิทย์/คณิต/อังกฤษ ≥ 3.25',
  },
  {
    roundName: 'รอบที่ 2 Quota',
    requirement:
      'กำลังเรียนหรือจบ ม.6 GPAX 5 หรือ 6 เทอม ≥ 3.00 และผลสอบ TGAT (รหัส 90) ≥ ร้อยละ 5',
  },
  {
    roundName: 'รอบที่ 3 Admission',
    requirement:
      'จบ ม.6 GPAX ≥ 2.50, TGAT ≥ ร้อยละ 5 และ A-Level 7 วิชา (61, 64, 65, 66, 70, 81, 82) ทุกรายวิชา ≥ ร้อยละ 5',
  },
  {
    roundName: 'รอบที่ 4 รับตรงอิสระ',
    requirement:
      'จบ ม.6 GPAX ≥ 2.50 และ GPA กลุ่มสาระวิทย์/คณิต/อังกฤษ ≥ 2.50',
  },
];

const createEmptyPostForm = () => ({
  id: '',
  category: 'temporary_staff' as RecruitmentCategory,
  announcedDate: '26 พฤศจิกายน พ.ศ. 2569',
  title: '',
  department: 'กลุ่มการพยาบาล',
  employmentType: 'ลูกจ้างชั่วคราว (รายวัน) เงินบำรุง',
  positionsCount: 1,
  compensation: 'วันละ 850 บาท',
  contractNote: 'สัญญาจ้างถึง 30 ก.ย. 2570 (ต่อสัญญาได้คราวละ 1 ปี)',
  applicationPeriod: '26 พฤศจิกายน – 15 ธันวาคม 2569',
  deadlineIso: '2026-12-15',
  applicationFee: 100,
  applicationMethod: 'online_or_walk_in' as 'online_or_walk_in' | 'walk_in_only',
  qualificationsText:
    'เพศชาย/หญิง อายุ 18–35 ปี\nวุฒิปริญญาตรีตรงตามสาขาที่เปิดรับสมัคร',
  evaluationText: 'สอบสัมภาษณ์ (100 คะแนน) เกณฑ์ผ่านไม่ต่ำกว่าร้อยละ 60',
  timelineText: '',
  requiredDocumentsText: '',
  scholarshipRounds: DEFAULT_SCHOLARSHIP_ROUNDS.map((r) => ({ ...r })),
  isAmended: false,
});

const createEmptyDocForm = () => ({
  id: '',
  title: '',
  audience: 'public' as DocumentAudience,
  pdfUrl: '',
  wordUrl: '',
  updatedAt: '26 พ.ย. 2569',
});

const createEmptyNewsForm = () => ({
  id: '',
  category: 'training' as NewsCategory,
  title: '',
  summary: '',
  content: '',
  publishedDate: '26 พฤศจิกายน 2569',
  eventLocation: 'ห้องประชุมชั้น 4 อาคารผู้ป่วยนอก รพร.เดชอุดม',
  attachmentUrl: '',
});

const createEmptyExamForm = () => ({
  id: '',
  stage: 'eligible_list' as ExamStageType,
  title: '',
  department: 'กลุ่มการพยาบาล',
  examDateTime: 'วันที่ 5 ธันวาคม 2569 เวลา 09.00 น.',
  examLocation: 'ห้องประชุมกลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3 รพร.เดชอุดม',
  publishedDate: '26 พฤศจิกายน 2569',
  pdfUrl: '',
  note: 'นำบัตรประจำตัวประชาชนฉบับจริงมารายงานตัวก่อนเวลาสอบ 30 นาที',
});

const createEmptyShowcaseForm = () => ({
  id: '',
  kind: 'activity' as ShowcaseKind,
  title: '',
  subtitle: 'คลินิกและบริการทางการแพทย์ • Smart Hospital • พัฒนาคุณภาพอย่างต่อเนื่อง',
  imageUrl: '',
  displayOrder: 1,
});

// ======================================
// =========Code ส่วนของ HrAdminPage Component ===============
// ======================================
export const HrAdminPage: React.FC<HrAdminPageProps> = ({
  posts,
  documents,
  newsList,
  examResults,
  showcaseItems,
  auditLogs,
  referenceDateIso,
  onChangeReferenceDate,
  onUpdatePosts,
  onUpdateDocuments,
  onUpdateNews,
  onUpdateExamResults,
  onUpdateShowcaseItems,
  onUpdateAuditLogs,
  onBackToSite,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTabKey>('posts');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Forms States
  const [isPostFormOpen, setIsPostFormOpen] = useState<boolean>(false);
  const [postForm, setPostForm] = useState(createEmptyPostForm());

  const [isDocFormOpen, setIsDocFormOpen] = useState<boolean>(false);
  const [docForm, setDocForm] = useState(createEmptyDocForm());

  const [isNewsFormOpen, setIsNewsFormOpen] = useState<boolean>(false);
  const [newsForm, setNewsForm] = useState(createEmptyNewsForm());

  const [isExamFormOpen, setIsExamFormOpen] = useState<boolean>(false);
  const [examForm, setExamForm] = useState(createEmptyExamForm());

  const [isShowcaseFormOpen, setIsShowcaseFormOpen] = useState<boolean>(false);
  const [showcaseForm, setShowcaseForm] = useState(createEmptyShowcaseForm());

  // ======================================
  // =========Code ส่วนของ Audit Log Helper ===============
  // ======================================
  const recordLog = async (action: string, targetTitle: string) => {
    const newEntry: AuditLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: `${formatThaiShortDate(getTodayIso())} (ระบบ Admin)`,
      actor: 'เจ้าหน้าที่ HR (อาคาร 5 ชั้น 3)',
      action,
      targetTitle,
    };
    const nextLogs = await appendAuditLog(newEntry, auditLogs);
    onUpdateAuditLogs(nextLogs);
  };

  // ======================================
  // =========Code ส่วนของ Recruitment CRUD Handlers ===============
  // ======================================
  const handleOpenCreatePost = () => {
    setPostForm(createEmptyPostForm());
    setIsPostFormOpen(true);
  };

  const handleOpenEditPost = (post: RecruitmentPost) => {
    const roundsToUse =
      post.scholarshipRounds && post.scholarshipRounds.length > 0
        ? post.scholarshipRounds.map((r) => ({ ...r }))
        : DEFAULT_SCHOLARSHIP_ROUNDS.map((r) => ({ ...r }));

    setPostForm({
      id: post.id,
      category: post.category,
      announcedDate: post.announcedDate,
      title: post.title,
      department: post.department,
      employmentType: post.employmentType,
      positionsCount: post.positionsCount,
      compensation: post.compensation,
      contractNote: post.contractNote || post.obligationNote || '',
      applicationPeriod: post.applicationPeriod,
      deadlineIso: post.deadlineIso,
      applicationFee: post.applicationFee,
      applicationMethod: post.applicationMethod,
      qualificationsText: post.qualifications.join('\n'),
      evaluationText: post.evaluationCriteria.join('\n'),
      timelineText: (post.scholarshipTimeline || []).join('\n'),
      requiredDocumentsText: (post.requiredDocuments || []).join('\n'),
      scholarshipRounds: roundsToUse,
      isAmended: post.isAmended,
    });
    setIsPostFormOpen(true);
  };

  const handleRoundFieldChange = (
    index: number,
    field: 'roundName' | 'requirement',
    value: string
  ) => {
    setPostForm((prev) => {
      const updatedRounds = prev.scholarshipRounds.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      );
      return { ...prev, scholarshipRounds: updatedRounds };
    });
  };

  const handleSubmitPostForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!postForm.title.trim()) return;

    setIsSaving(true);
    try {
      const isEditMode = Boolean(postForm.id);
      const isScholarship = postForm.category === 'scholarship';

      const parsedTimeline = postForm.timelineText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const parsedRequiredDocs = postForm.requiredDocumentsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const cleanedRounds = isScholarship
        ? postForm.scholarshipRounds
            .map((r) => ({
              roundName: r.roundName.trim(),
              requirement: r.requirement.trim(),
            }))
            .filter((r) => r.roundName && r.requirement)
        : undefined;

      const payload: RecruitmentPost = {
        id: isEditMode ? postForm.id : `post-${Date.now()}`,
        category: postForm.category,
        announcedDate: postForm.announcedDate.trim(),
        title: postForm.title.trim(),
        department: postForm.department.trim(),
        employmentType: postForm.employmentType.trim(),
        positionsCount: Math.max(1, Number(postForm.positionsCount) || 1),
        compensation: postForm.compensation.trim(),
        contractNote:
          !isScholarship && postForm.contractNote.trim()
            ? postForm.contractNote.trim()
            : undefined,
        obligationNote:
          isScholarship && postForm.contractNote.trim()
            ? postForm.contractNote.trim()
            : undefined,
        applicationPeriod: postForm.applicationPeriod.trim(),
        deadlineIso: postForm.deadlineIso,
        applicationFee: Math.max(0, Number(postForm.applicationFee) || 0),
        applicationMethod: postForm.applicationMethod,
        qualifications: postForm.qualificationsText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        evaluationCriteria: postForm.evaluationText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        scholarshipRounds: cleanedRounds,
        scholarshipTimeline:
          parsedTimeline.length > 0 ? parsedTimeline : undefined,
        requiredDocuments:
          parsedRequiredDocs.length > 0 ? parsedRequiredDocs : undefined,
        isAmended: postForm.isAmended,
      };

      const nextPosts = await saveRecruitmentPost(payload, posts);
      onUpdatePosts(nextPosts);
      await recordLog(
        isEditMode
          ? 'แก้ไขประกาศรับสมัครงาน/ทุน'
          : 'เพิ่มประกาศรับสมัครงาน/ทุนใหม่',
        payload.title
      );
      setIsPostFormOpen(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleAmended = async (post: RecruitmentPost) => {
    const updatedPost: RecruitmentPost = {
      ...post,
      isAmended: !post.isAmended,
    };
    const nextPosts = await saveRecruitmentPost(updatedPost, posts);
    onUpdatePosts(nextPosts);
    await recordLog(
      updatedPost.isAmended
        ? 'เปิดป้ายสีแดง "แก้ไขเพิ่มเติม"'
        : 'ปิดป้ายสีแดง "แก้ไขเพิ่มเติม"',
      post.title
    );
  };

  const handleDeletePost = async (post: RecruitmentPost) => {
    if (!window.confirm(`ยืนยันการลบประกาศ "${post.title}" ใช่หรือไม่?`)) return;
    const nextPosts = await deleteRecruitmentPost(post.id, posts);
    onUpdatePosts(nextPosts);
    await recordLog('ลบประกาศรับสมัครงาน/ทุน', post.title);
  };

  // ======================================
  // =========Code ส่วนของ Documents CRUD Handlers ===============
  // ======================================
  const handleOpenCreateDoc = () => {
    setDocForm(createEmptyDocForm());
    setIsDocFormOpen(true);
  };

  const handleOpenEditDoc = (doc: HrDocumentItem) => {
    setDocForm({
      id: doc.id,
      title: doc.title,
      audience: doc.audience,
      pdfUrl: doc.pdfUrl,
      wordUrl: doc.wordUrl || '',
      updatedAt: doc.updatedAt,
    });
    setIsDocFormOpen(true);
  };

  const handleUploadDocPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSaving(true);
    try {
      const uploadedUrl = await uploadHrFileToStorage(file);
      setDocForm((prev) => ({
        ...prev,
        pdfUrl: uploadedUrl,
        title: prev.title || file.name.replace(/\.pdf$/i, ''),
      }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadDocWord = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSaving(true);
    try {
      const uploadedUrl = await uploadHrFileToStorage(file);
      setDocForm((prev) => ({ ...prev, wordUrl: uploadedUrl }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmitDocForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docForm.title.trim() || !docForm.pdfUrl.trim()) return;

    setIsSaving(true);
    try {
      const isEditMode = Boolean(docForm.id);
      const payload: HrDocumentItem = {
        id: isEditMode ? docForm.id : `doc-${Date.now()}`,
        title: docForm.title.trim(),
        audience: docForm.audience,
        pdfUrl: docForm.pdfUrl.trim(),
        wordUrl: docForm.wordUrl.trim() || undefined,
        updatedAt: docForm.updatedAt.trim(),
      };

      const nextDocs = await saveHrDocument(payload, documents);
      onUpdateDocuments(nextDocs);
      await recordLog(
        isEditMode ? 'แก้ไขเอกสารแบบฟอร์ม' : 'เพิ่มเอกสารแบบฟอร์มใหม่',
        payload.title
      );
      setIsDocFormOpen(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteDoc = async (doc: HrDocumentItem) => {
    if (!window.confirm(`ยืนยันการลบเอกสาร "${doc.title}" ใช่หรือไม่?`)) return;
    const nextDocs = await deleteHrDocument(doc.id, documents);
    onUpdateDocuments(nextDocs);
    await recordLog('ลบเอกสารแบบฟอร์ม', doc.title);
  };

  // ======================================
  // =========Code ส่วนของ News CRUD Handlers ===============
  // ======================================
  const handleOpenCreateNews = () => {
    setNewsForm(createEmptyNewsForm());
    setIsNewsFormOpen(true);
  };

  const handleOpenEditNews = (item: HrNewsItem) => {
    setNewsForm({
      id: item.id,
      category: item.category,
      title: item.title,
      summary: item.summary,
      content: item.content,
      publishedDate: item.publishedDate,
      eventLocation: item.eventLocation || '',
      attachmentUrl: item.attachmentUrl || '',
    });
    setIsNewsFormOpen(true);
  };

  const handleUploadNewsAttachment = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSaving(true);
    try {
      const uploadedUrl = await uploadHrFileToStorage(file);
      setNewsForm((prev) => ({ ...prev, attachmentUrl: uploadedUrl }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmitNewsForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsForm.title.trim() || !newsForm.summary.trim()) return;

    setIsSaving(true);
    try {
      const isEditMode = Boolean(newsForm.id);
      const payload: HrNewsItem = {
        id: isEditMode ? newsForm.id : `news-${Date.now()}`,
        category: newsForm.category,
        title: newsForm.title.trim(),
        summary: newsForm.summary.trim(),
        content: newsForm.content.trim() || newsForm.summary.trim(),
        publishedDate: newsForm.publishedDate.trim(),
        eventLocation: newsForm.eventLocation.trim() || undefined,
        attachmentUrl: newsForm.attachmentUrl.trim() || undefined,
      };

      const nextNews = await saveHrNewsItem(payload, newsList);
      onUpdateNews(nextNews);
      await recordLog(
        isEditMode ? 'แก้ไขข่าวสาร/โครงการอบรม' : 'เพิ่มข่าวสาร/โครงการอบรมใหม่',
        payload.title
      );
      setIsNewsFormOpen(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteNews = async (item: HrNewsItem) => {
    if (!window.confirm(`ยืนยันการลบข่าวสาร "${item.title}" ใช่หรือไม่?`)) return;
    const nextNews = await deleteHrNewsItem(item.id, newsList);
    onUpdateNews(nextNews);
    await recordLog('ลบข่าวสาร/โครงการอบรม', item.title);
  };

  // ======================================
  // =========Code ส่วนของ Exam Results CRUD Handlers (ข้อ 4) ===============
  // ======================================
  const handleOpenCreateExam = () => {
    setExamForm(createEmptyExamForm());
    setIsExamFormOpen(true);
  };

  const handleOpenEditExam = (exam: ExamResultItem) => {
    setExamForm({
      id: exam.id,
      stage: exam.stage,
      title: exam.title,
      department: exam.department,
      examDateTime: exam.examDateTime,
      examLocation: exam.examLocation,
      publishedDate: exam.publishedDate,
      pdfUrl: exam.pdfUrl || '',
      note: exam.note || '',
    });
    setIsExamFormOpen(true);
  };

  const handleUploadExamPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSaving(true);
    try {
      const uploadedUrl = await uploadHrFileToStorage(file);
      setExamForm((prev) => ({ ...prev, pdfUrl: uploadedUrl }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmitExamForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examForm.title.trim()) return;

    setIsSaving(true);
    try {
      const isEditMode = Boolean(examForm.id);
      const payload: ExamResultItem = {
        id: isEditMode ? examForm.id : `exam-${Date.now()}`,
        stage: examForm.stage,
        title: examForm.title.trim(),
        department: examForm.department.trim(),
        examDateTime: examForm.examDateTime.trim(),
        examLocation: examForm.examLocation.trim(),
        publishedDate: examForm.publishedDate.trim(),
        pdfUrl: examForm.pdfUrl.trim() || undefined,
        note: examForm.note.trim() || undefined,
      };

      const nextExams = await saveExamResult(payload, examResults);
      onUpdateExamResults(nextExams);
      await recordLog(
        isEditMode ? 'แก้ไขประกาศรายชื่อสอบ/ผลสอบ' : 'เพิ่มประกาศรายชื่อสอบ/ผลสอบ',
        payload.title
      );
      setIsExamFormOpen(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteExam = async (exam: ExamResultItem) => {
    if (!window.confirm(`ยืนยันการลบประกาศ "${exam.title}" ใช่หรือไม่?`)) return;
    const nextExams = await deleteExamResult(exam.id, examResults);
    onUpdateExamResults(nextExams);
    await recordLog('ลบประกาศรายชื่อสอบ/ผลสอบ', exam.title);
  };

  // ======================================
  // =========Code ส่วนของ Showcase Gallery & Executives CRUD Handlers (ข้อ 2) ===============
  // ======================================
  const handleOpenCreateShowcase = () => {
    setShowcaseForm({
      ...createEmptyShowcaseForm(),
      displayOrder: showcaseItems.length + 1,
    });
    setIsShowcaseFormOpen(true);
  };

  const handleOpenEditShowcase = (item: ShowcaseItem) => {
    setShowcaseForm({
      id: item.id,
      kind: item.kind,
      title: item.title,
      subtitle: item.subtitle,
      imageUrl: item.imageUrl,
      displayOrder: item.displayOrder,
    });
    setIsShowcaseFormOpen(true);
  };

  const handleUploadShowcaseImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsSaving(true);
    try {
      const uploadedUrl = await uploadHrFileToStorage(file);
      setShowcaseForm((prev) => ({ ...prev, imageUrl: uploadedUrl }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmitShowcaseForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showcaseForm.title.trim()) return;

    setIsSaving(true);
    try {
      const isEditMode = Boolean(showcaseForm.id);
      const payload: ShowcaseItem = {
        id: isEditMode ? showcaseForm.id : `show-${Date.now()}`,
        kind: showcaseForm.kind,
        title: showcaseForm.title.trim(),
        subtitle: showcaseForm.subtitle.trim(),
        imageUrl: showcaseForm.imageUrl.trim(),
        displayOrder: Math.max(1, Number(showcaseForm.displayOrder) || 1),
      };

      const nextShowcase = await saveShowcaseItem(payload, showcaseItems);
      onUpdateShowcaseItems(nextShowcase);
      await recordLog(
        isEditMode ? 'แก้ไขภาพกิจกรรม/ผู้บริหาร' : 'เพิ่มภาพกิจกรรม/ผู้บริหารใหม่',
        payload.title
      );
      setIsShowcaseFormOpen(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteShowcase = async (item: ShowcaseItem) => {
    if (!window.confirm(`ยืนยันการลบรายการ "${item.title}" ใช่หรือไม่?`)) return;
    const nextShowcase = await deleteShowcaseItem(item.id, showcaseItems);
    onUpdateShowcaseItems(nextShowcase);
    await recordLog('ลบภาพกิจกรรม/ผู้บริหาร', item.title);
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <div className={styles.adminWrapper}>
      {/* ====================================== */}
      {/* =========Code ส่วนของ Admin Top Bar =============== */}
      {/* ====================================== */}
      <header className={styles.adminTopBar}>
        <div className={styles.adminTopContainer}>
          <div className={styles.adminBrandGroup}>
            <button
              type="button"
              onClick={onBackToSite}
              className={styles.backSiteBtn}
            >
              <ArrowLeft size={17} />
              <span>กลับหน้าเว็บไซต์หลัก</span>
            </button>

            <div>
              <h1 className={styles.adminPageTitle}>
                ระบบจัดการข้อมูลหลังบ้าน (HR Admin CRUD)
              </h1>
              <p className={styles.adminPageSubtitle}>
                กลุ่มงานทรัพยากรบุคคล โรงพยาบาลสมเด็จพระยุพราชเดชอุดม
              </p>
            </div>
          </div>

          <div
            className={
              isSupabaseConfigured
                ? styles.dbBadgeSupabase
                : styles.dbBadgeLocal
            }
          >
            {isSupabaseConfigured ? (
              <>
                <Database size={16} />
                <span>เชื่อมต่อ Supabase Cloud แล้ว</span>
              </>
            ) : (
              <>
                <HardDrive size={16} />
                <span>โหมดทดสอบ LocalStorage</span>
              </>
            )}
          </div>
        </div>
      </header>

      <main className={styles.adminMainContainer}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Auto-Expire Simulator Bar =============== */}
        {/* ====================================== */}
        <section className={styles.simulatorCard}>
          <div className={styles.simulatorInfo}>
            <div className={styles.simulatorIconBox}>
              <CalendarClock size={22} />
            </div>
            <div>
              <h2 className={styles.simulatorTitle}>
                จำลองวันที่ระบบ (ทดสอบ Auto-Expire ย้ายไปแท็บปิดรับสมัครอัตโนมัติ)
              </h2>
              <p className={styles.simulatorDesc}>
                วันที่อ้างอิงปัจจุบัน:{' '}
                <strong>{formatThaiShortDate(referenceDateIso)}</strong>
              </p>
            </div>
          </div>

          <div className={styles.simulatorControls}>
            <input
              type="date"
              value={referenceDateIso}
              onChange={(e) => onChangeReferenceDate(e.target.value)}
              className={styles.datePickerInput}
              aria-label="เลือกวันที่จำลองระบบ"
            />
            <button
              type="button"
              onClick={() => onChangeReferenceDate('2026-11-17')}
              className={styles.presetDateBtn}
            >
              <RotateCcw size={14} />
              <span>17 พ.ย. 69 (เปิดครบทุกรายการ)</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeReferenceDate('2026-11-25')}
              className={styles.presetDateBtnWarn}
            >
              <span>จำลอง 25 พ.ย. 69 (ทุนพยาบาลหมดเขต)</span>
            </button>
          </div>
        </section>

        {/* ====================================== */}
        {/* =========Code ส่วนของ 6 Admin Navigation Tabs =============== */}
        {/* ====================================== */}
        <div className={styles.adminTabsRow}>
          <button
            type="button"
            className={
              activeTab === 'posts'
                ? styles.adminTabActive
                : styles.adminTabBtn
            }
            onClick={() => setActiveTab('posts')}
          >
            <Briefcase size={17} />
            <span>รับสมัครงาน & ทุน ({posts.length})</span>
          </button>

          <button
            type="button"
            className={
              activeTab === 'exams'
                ? styles.adminTabActive
                : styles.adminTabBtn
            }
            onClick={() => setActiveTab('exams')}
          >
            <ClipboardCheck size={17} />
            <span>ผู้มีสิทธิ์สอบ & ผลสอบ ({examResults.length})</span>
          </button>

          <button
            type="button"
            className={
              activeTab === 'documents'
                ? styles.adminTabActive
                : styles.adminTabBtn
            }
            onClick={() => setActiveTab('documents')}
          >
            <FileText size={17} />
            <span>คลังเอกสาร ({documents.length})</span>
          </button>

          <button
            type="button"
            className={
              activeTab === 'news' ? styles.adminTabActive : styles.adminTabBtn
            }
            onClick={() => setActiveTab('news')}
          >
            <Newspaper size={17} />
            <span>ข่าวสาร & อบรม ({newsList.length})</span>
          </button>

          <button
            type="button"
            className={
              activeTab === 'showcase'
                ? styles.adminTabActive
                : styles.adminTabBtn
            }
            onClick={() => setActiveTab('showcase')}
          >
            <ImageIcon size={17} />
            <span>ภาพกิจกรรม & ผู้บริหาร ({showcaseItems.length})</span>
          </button>

          <button
            type="button"
            className={
              activeTab === 'logs' ? styles.adminTabActive : styles.adminTabBtn
            }
            onClick={() => setActiveTab('logs')}
          >
            <History size={17} />
            <span>ประวัติแก้ไข ({auditLogs.length})</span>
          </button>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ TAB 1: Recruitment Posts CRUD =============== */}
        {/* ====================================== */}
        {activeTab === 'posts' && (
          <section className={styles.crudPanel}>
            <div className={styles.panelHeader}>
              <div>
                <h2 className={styles.panelTitle}>
                  รายการประกาศรับสมัครงานและทุนการศึกษาทั้งหมด
                </h2>
                <p className={styles.panelSub}>
                  เพิ่มประกาศใหม่ แก้ไขรายละเอียด เปิด-ปิดป้ายสีแดง หรือลบรายการได้ทันที
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenCreatePost}
                className={styles.primaryAddBtn}
              >
                <Plus size={18} />
                <span>เพิ่มประกาศใหม่</span>
              </button>
            </div>

            {isPostFormOpen && (
              <form
                onSubmit={handleSubmitPostForm}
                className={styles.crudFormCard}
              >
                <div className={styles.formHeaderRow}>
                  <h3 className={styles.formTitle}>
                    {postForm.id ? 'แก้ไขข้อมูลประกาศ' : 'เพิ่มประกาศใหม่'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsPostFormOpen(false)}
                    className={styles.iconCloseBtn}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>หมวดหมู่ประกาศ *</label>
                    <select
                      value={postForm.category}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          category: e.target.value as RecruitmentCategory,
                        })
                      }
                      className={styles.fieldInput}
                    >
                      <option value="temporary_staff">
                        ลูกจ้างชั่วคราว (รายวัน/รายเดือน)
                      </option>
                      <option value="scholarship">ทุนสนับสนุนการศึกษา</option>
                    </select>
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>
                      ชื่อตำแหน่ง / ชื่อทุนการศึกษา *
                    </label>
                    <input
                      type="text"
                      required
                      value={postForm.title}
                      onChange={(e) =>
                        setPostForm({ ...postForm, title: e.target.value })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>กลุ่มงานสังกัด *</label>
                    <input
                      type="text"
                      required
                      value={postForm.department}
                      onChange={(e) =>
                        setPostForm({ ...postForm, department: e.target.value })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>จำนวนอัตรา/ทุน *</label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={postForm.positionsCount}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          positionsCount: Number(e.target.value),
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>ค่าตอบแทน/มูลค่าทุน *</label>
                    <input
                      type="text"
                      required
                      value={postForm.compensation}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          compensation: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>วันปิดรับสมัคร *</label>
                    <input
                      type="date"
                      required
                      value={postForm.deadlineIso}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          deadlineIso: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>
                </div>

                <div className={styles.formGridTwo}>
                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>
                      คุณสมบัติผู้สมัคร (ขึ้นบรรทัดใหม่เพื่อแยกข้อ)
                    </label>
                    <textarea
                      rows={4}
                      value={postForm.qualificationsText}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          qualificationsText: e.target.value,
                        })
                      }
                      className={styles.fieldTextarea}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>
                      หลักเกณฑ์การประเมิน (ขึ้นบรรทัดใหม่เพื่อแยกข้อ)
                    </label>
                    <textarea
                      rows={4}
                      value={postForm.evaluationText}
                      onChange={(e) =>
                        setPostForm({
                          ...postForm,
                          evaluationText: e.target.value,
                        })
                      }
                      className={styles.fieldTextarea}
                    />
                  </div>
                </div>

                {postForm.category === 'scholarship' && (
                  <div className={styles.roundsEditorBox}>
                    <div className={styles.roundsEditorHeader}>
                      <GraduationCap size={18} />
                      <span>เกณฑ์การคัดเลือกแยกตามรอบ TCAS</span>
                    </div>
                    <div className={styles.roundsEditorGrid}>
                      {postForm.scholarshipRounds.map((round, index) => (
                        <div key={index} className={styles.roundEditItem}>
                          <input
                            type="text"
                            value={round.roundName}
                            onChange={(e) =>
                              handleRoundFieldChange(
                                index,
                                'roundName',
                                e.target.value
                              )
                            }
                            className={styles.fieldInput}
                          />
                          <textarea
                            rows={2}
                            value={round.requirement}
                            onChange={(e) =>
                              handleRoundFieldChange(
                                index,
                                'requirement',
                                e.target.value
                              )
                            }
                            className={styles.fieldTextarea}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <label className={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={postForm.isAmended}
                    onChange={(e) =>
                      setPostForm({ ...postForm, isAmended: e.target.checked })
                    }
                  />
                  <span>แสดงป้ายสีแดง “แก้ไขเพิ่มเติม”</span>
                </label>

                <div className={styles.formActionsRow}>
                  <button
                    type="button"
                    onClick={() => setIsPostFormOpen(false)}
                    className={styles.cancelBtn}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className={styles.saveSubmitBtn}
                  >
                    <Save size={16} />
                    <span>{isSaving ? 'กำลังบันทึก...' : 'บันทึกประกาศ'}</span>
                  </button>
                </div>
              </form>
            )}

            <div className={styles.tableWrapper}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>ตำแหน่ง / หัวข้อประกาศ</th>
                    <th>จำนวน</th>
                    <th>วันปิดรับสมัคร</th>
                    <th>สถานะ</th>
                    <th>จัดการ (CRUD)</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => {
                    const expired = isPostExpired(
                      post.deadlineIso,
                      referenceDateIso
                    );
                    return (
                      <tr key={post.id}>
                        <td>
                          <div className={styles.tableTitleCell}>
                            <span className={styles.rowTitleText}>
                              {post.title}
                            </span>
                            <span className={styles.rowSubText}>
                              {post.department}
                            </span>
                          </div>
                        </td>
                        <td>
                          {post.positionsCount}{' '}
                          {post.category === 'scholarship' ? 'ทุน' : 'อัตรา'}
                        </td>
                        <td>{formatThaiShortDate(post.deadlineIso)}</td>
                        <td>
                          <span
                            className={
                              expired
                                ? styles.statusPillExpired
                                : styles.statusPillOpen
                            }
                          >
                            {expired ? 'ปิดรับสมัคร' : 'เปิดรับสมัคร'}
                          </span>
                        </td>
                        <td>
                          <div className={styles.rowActionButtons}>
                            <button
                              type="button"
                              onClick={() => handleToggleAmended(post)}
                              className={
                                post.isAmended
                                  ? styles.amendToggleActive
                                  : styles.amendToggleBtn
                              }
                            >
                              <AlertTriangle size={14} />
                              <span>ป้ายแก้ไข</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenEditPost(post)}
                              className={styles.editRowBtn}
                            >
                              <Pencil size={14} />
                              <span>แก้ไข</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePost(post)}
                              className={styles.deleteRowBtn}
                            >
                              <Trash2 size={14} />
                              <span>ลบ</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ====================================== */}
        {/* =========Code ส่วนของ TAB 2: Exam Results CRUD (ข้อ 4) =============== */}
        {/* ====================================== */}
        {activeTab === 'exams' && (
          <section className={styles.crudPanel}>
            <div className={styles.panelHeader}>
              <div>
                <h2 className={styles.panelTitle}>
                  จัดการประกาศรายชื่อผู้มีสิทธิ์สอบและผลสอบ
                </h2>
                <p className={styles.panelSub}>
                  ลงประกาศวัน-เวลา-สถานที่สอบ พร้อมอัปโหลดไฟล์ PDF รายชื่อผู้มีสิทธิ์สอบหรือผลสอบ
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenCreateExam}
                className={styles.primaryAddBtn}
              >
                <Plus size={18} />
                <span>เพิ่มประกาศรายชื่อสอบ / ผลสอบ</span>
              </button>
            </div>

            {isExamFormOpen && (
              <form
                onSubmit={handleSubmitExamForm}
                className={styles.crudFormCard}
              >
                <div className={styles.formHeaderRow}>
                  <h3 className={styles.formTitle}>
                    {examForm.id
                      ? 'แก้ไขประกาศรายชื่อสอบ/ผลสอบ'
                      : 'เพิ่มประกาศรายชื่อสอบ/ผลสอบใหม่'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsExamFormOpen(false)}
                    className={styles.iconCloseBtn}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>ประเภทประกาศ *</label>
                    <select
                      value={examForm.stage}
                      onChange={(e) =>
                        setExamForm({
                          ...examForm,
                          stage: e.target.value as ExamStageType,
                        })
                      }
                      className={styles.fieldInput}
                    >
                      <option value="eligible_list">
                        ประกาศรายชื่อผู้มีสิทธิ์สอบ
                      </option>
                      <option value="final_result">
                        ประกาศผลผู้ผ่านการคัดเลือก
                      </option>
                    </select>
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>หัวข้อประกาศ *</label>
                    <input
                      type="text"
                      required
                      value={examForm.title}
                      onChange={(e) =>
                        setExamForm({ ...examForm, title: e.target.value })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>กลุ่มงานสังกัด *</label>
                    <input
                      type="text"
                      required
                      value={examForm.department}
                      onChange={(e) =>
                        setExamForm({ ...examForm, department: e.target.value })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>
                      วันและเวลาสอบ / วันรายงานตัว *
                    </label>
                    <input
                      type="text"
                      required
                      value={examForm.examDateTime}
                      onChange={(e) =>
                        setExamForm({
                          ...examForm,
                          examDateTime: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>
                      สถานที่สอบ / จุดรายงานตัว *
                    </label>
                    <input
                      type="text"
                      required
                      value={examForm.examLocation}
                      onChange={(e) =>
                        setExamForm({
                          ...examForm,
                          examLocation: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>
                      อัปโหลดไฟล์ PDF รายชื่อ (ถ้ามี)
                    </label>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleUploadExamPdf}
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>หมายเหตุเพิ่มเติม</label>
                    <input
                      type="text"
                      value={examForm.note}
                      onChange={(e) =>
                        setExamForm({ ...examForm, note: e.target.value })
                      }
                      className={styles.fieldInput}
                    />
                  </div>
                </div>

                <div className={styles.formActionsRow}>
                  <button
                    type="button"
                    onClick={() => setIsExamFormOpen(false)}
                    className={styles.cancelBtn}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className={styles.saveSubmitBtn}
                  >
                    <Save size={16} />
                    <span>บันทึกประกาศสอบ</span>
                  </button>
                </div>
              </form>
            )}

            <div className={styles.tableWrapper}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>หัวข้อประกาศสอบ / ผลสอบ</th>
                    <th>ประเภท</th>
                    <th>วัน-เวลาสอบ / รายงานตัว</th>
                    <th>จัดการ (CRUD)</th>
                  </tr>
                </thead>
                <tbody>
                  {examResults.map((exam) => (
                    <tr key={exam.id}>
                      <td>
                        <div className={styles.tableTitleCell}>
                          <span className={styles.rowTitleText}>
                            {exam.title}
                          </span>
                          <span className={styles.rowSubText}>
                            {exam.examLocation}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span
                          className={
                            exam.stage === 'final_result'
                              ? styles.statusPillOpen
                              : styles.statusPillInternal
                          }
                        >
                          {exam.stage === 'final_result'
                            ? 'ผลผู้ผ่านคัดเลือก'
                            : 'รายชื่อมีสิทธิ์สอบ'}
                        </span>
                      </td>
                      <td>{exam.examDateTime}</td>
                      <td>
                        <div className={styles.rowActionButtons}>
                          <button
                            type="button"
                            onClick={() => handleOpenEditExam(exam)}
                            className={styles.editRowBtn}
                          >
                            <Pencil size={14} />
                            <span>แก้ไข</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExam(exam)}
                            className={styles.deleteRowBtn}
                          >
                            <Trash2 size={14} />
                            <span>ลบ</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ====================================== */}
        {/* =========Code ส่วนของ TAB 3: Documents CRUD =============== */}
        {/* ====================================== */}
        {activeTab === 'documents' && (
          <section className={styles.crudPanel}>
            <div className={styles.panelHeader}>
              <div>
                <h2 className={styles.panelTitle}>
                  จัดการคลังเอกสารและแบบฟอร์ม (อัปโหลดไฟล์ PDF / Word จริง)
                </h2>
                <p className={styles.panelSub}>
                  เลือกไฟล์ .pdf และ .docx จากเครื่องเพื่ออัปโหลดขึ้น Supabase Storage
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenCreateDoc}
                className={styles.primaryAddBtn}
              >
                <Plus size={18} />
                <span>เพิ่มแบบฟอร์มใหม่</span>
              </button>
            </div>

            {isDocFormOpen && (
              <form
                onSubmit={handleSubmitDocForm}
                className={styles.crudFormCard}
              >
                <div className={styles.formHeaderRow}>
                  <h3 className={styles.formTitle}>
                    {docForm.id
                      ? 'แก้ไขข้อมูลแบบฟอร์มเอกสาร'
                      : 'เพิ่มแบบฟอร์มเอกสารใหม่'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsDocFormOpen(false)}
                    className={styles.iconCloseBtn}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>หมวดผู้ใช้งาน *</label>
                    <select
                      value={docForm.audience}
                      onChange={(e) =>
                        setDocForm({
                          ...docForm,
                          audience: e.target.value as DocumentAudience,
                        })
                      }
                      className={styles.fieldInput}
                    >
                      <option value="public">
                        บุคคลภายนอก (เปิดดาวน์โหลดสาธารณะ)
                      </option>
                      <option value="internal">
                        บุคลากรภายใน (ล็อกด้วย Staff PIN)
                      </option>
                    </select>
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>ชื่อเอกสาร *</label>
                    <input
                      type="text"
                      required
                      value={docForm.title}
                      onChange={(e) =>
                        setDocForm({ ...docForm, title: e.target.value })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>
                      เลือกไฟล์ PDF จากเครื่อง *
                    </label>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleUploadDocPdf}
                      className={styles.fieldInput}
                    />
                    <input
                      type="text"
                      required
                      value={docForm.pdfUrl}
                      onChange={(e) =>
                        setDocForm({ ...docForm, pdfUrl: e.target.value })
                      }
                      placeholder="URL ไฟล์ PDF"
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>
                      เลือกไฟล์ Word (.docx) (ถ้ามี)
                    </label>
                    <input
                      type="file"
                      accept=".doc,.docx"
                      onChange={handleUploadDocWord}
                      className={styles.fieldInput}
                    />
                    <input
                      type="text"
                      value={docForm.wordUrl}
                      onChange={(e) =>
                        setDocForm({ ...docForm, wordUrl: e.target.value })
                      }
                      placeholder="URL ไฟล์ Word"
                      className={styles.fieldInput}
                    />
                  </div>
                </div>

                <div className={styles.formActionsRow}>
                  <button
                    type="button"
                    onClick={() => setIsDocFormOpen(false)}
                    className={styles.cancelBtn}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className={styles.saveSubmitBtn}
                  >
                    <Save size={16} />
                    <span>{isSaving ? 'กำลังอัปโหลด...' : 'บันทึกเอกสาร'}</span>
                  </button>
                </div>
              </form>
            )}

            <div className={styles.tableWrapper}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>ชื่อแบบฟอร์ม / เอกสาร</th>
                    <th>หมวดหมู่</th>
                    <th>ไฟล์ที่รองรับ</th>
                    <th>จัดการ (CRUD)</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc) => (
                    <tr key={doc.id}>
                      <td className={styles.rowTitleText}>{doc.title}</td>
                      <td>
                        <span
                          className={
                            doc.audience === 'public'
                              ? styles.statusPillOpen
                              : styles.statusPillInternal
                          }
                        >
                          {doc.audience === 'public'
                            ? 'บุคคลภายนอก'
                            : 'บุคลากรภายใน'}
                        </span>
                      </td>
                      <td>
                        {doc.wordUrl ? 'PDF + Word (.docx)' : 'PDF เท่านั้น'}
                      </td>
                      <td>
                        <div className={styles.rowActionButtons}>
                          <button
                            type="button"
                            onClick={() => handleOpenEditDoc(doc)}
                            className={styles.editRowBtn}
                          >
                            <Pencil size={14} />
                            <span>แก้ไข</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteDoc(doc)}
                            className={styles.deleteRowBtn}
                          >
                            <Trash2 size={14} />
                            <span>ลบ</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ====================================== */}
        {/* =========Code ส่วนของ TAB 4: News & Training CRUD =============== */}
        {/* ====================================== */}
        {activeTab === 'news' && (
          <section className={styles.crudPanel}>
            <div className={styles.panelHeader}>
              <div>
                <h2 className={styles.panelTitle}>
                  จัดการข่าวประชาสัมพันธ์ หนังสือเวียน และโครงการอบรม
                </h2>
                <p className={styles.panelSub}>
                  เพิ่ม แก้ไข หรือลบข่าวสารและตารางอบรมบุคลากร
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenCreateNews}
                className={styles.primaryAddBtn}
              >
                <Plus size={18} />
                <span>เพิ่มข่าวสาร / อบรมใหม่</span>
              </button>
            </div>

            {isNewsFormOpen && (
              <form
                onSubmit={handleSubmitNewsForm}
                className={styles.crudFormCard}
              >
                <div className={styles.formHeaderRow}>
                  <h3 className={styles.formTitle}>
                    {newsForm.id ? 'แก้ไขข่าวสาร' : 'เพิ่มข่าวสารใหม่'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsNewsFormOpen(false)}
                    className={styles.iconCloseBtn}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>หมวดหมู่ข่าว *</label>
                    <select
                      value={newsForm.category}
                      onChange={(e) =>
                        setNewsForm({
                          ...newsForm,
                          category: e.target.value as NewsCategory,
                        })
                      }
                      className={styles.fieldInput}
                    >
                      <option value="training">อบรมและพัฒนาบุคลากร</option>
                      <option value="circular">หนังสือเวียน / คำสั่ง</option>
                      <option value="news">ข่าวประชาสัมพันธ์ HR</option>
                    </select>
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>หัวข้อข่าว *</label>
                    <input
                      type="text"
                      required
                      value={newsForm.title}
                      onChange={(e) =>
                        setNewsForm({ ...newsForm, title: e.target.value })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>วันที่เผยแพร่ *</label>
                    <input
                      type="text"
                      required
                      value={newsForm.publishedDate}
                      onChange={(e) =>
                        setNewsForm({
                          ...newsForm,
                          publishedDate: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>สถานที่จัดอบรม</label>
                    <input
                      type="text"
                      value={newsForm.eventLocation}
                      onChange={(e) =>
                        setNewsForm({
                          ...newsForm,
                          eventLocation: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>ไฟล์แนบ PDF</label>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleUploadNewsAttachment}
                      className={styles.fieldInput}
                    />
                  </div>
                </div>

                <div className={styles.formGridTwo}>
                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>ข้อความสรุปย่อ *</label>
                    <textarea
                      rows={3}
                      required
                      value={newsForm.summary}
                      onChange={(e) =>
                        setNewsForm({ ...newsForm, summary: e.target.value })
                      }
                      className={styles.fieldTextarea}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>เนื้อหาฉบับเต็ม</label>
                    <textarea
                      rows={3}
                      value={newsForm.content}
                      onChange={(e) =>
                        setNewsForm({ ...newsForm, content: e.target.value })
                      }
                      className={styles.fieldTextarea}
                    />
                  </div>
                </div>

                <div className={styles.formActionsRow}>
                  <button
                    type="button"
                    onClick={() => setIsNewsFormOpen(false)}
                    className={styles.cancelBtn}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className={styles.saveSubmitBtn}
                  >
                    <Save size={16} />
                    <span>บันทึกข่าวสาร</span>
                  </button>
                </div>
              </form>
            )}

            <div className={styles.tableWrapper}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>หัวข้อข่าวสาร / โครงการอบรม</th>
                    <th>วันที่เผยแพร่</th>
                    <th>จัดการ (CRUD)</th>
                  </tr>
                </thead>
                <tbody>
                  {newsList.map((item) => (
                    <tr key={item.id}>
                      <td className={styles.rowTitleText}>{item.title}</td>
                      <td>{item.publishedDate}</td>
                      <td>
                        <div className={styles.rowActionButtons}>
                          <button
                            type="button"
                            onClick={() => handleOpenEditNews(item)}
                            className={styles.editRowBtn}
                          >
                            <Pencil size={14} />
                            <span>แก้ไข</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteNews(item)}
                            className={styles.deleteRowBtn}
                          >
                            <Trash2 size={14} />
                            <span>ลบ</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ====================================== */}
        {/* =========Code ส่วนของ TAB 5: Showcase Gallery & Executives CRUD (ข้อ 2) =============== */}
        {/* ====================================== */}
        {activeTab === 'showcase' && (
          <section className={styles.crudPanel}>
            <div className={styles.panelHeader}>
              <div>
                <h2 className={styles.panelTitle}>
                  จัดการภาพกิจกรรมโรงพยาบาลและทำเนียบผู้บริหาร
                </h2>
                <p className={styles.panelSub}>
                  อัปโหลดรูปภาพกิจกรรมหน้าแรก และรูปผู้บริหารโรงพยาบาลสมเด็จพระยุพราชเดชอุดม
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenCreateShowcase}
                className={styles.primaryAddBtn}
              >
                <Plus size={18} />
                <span>เพิ่มรูปภาพใหม่</span>
              </button>
            </div>

            {isShowcaseFormOpen && (
              <form
                onSubmit={handleSubmitShowcaseForm}
                className={styles.crudFormCard}
              >
                <div className={styles.formHeaderRow}>
                  <h3 className={styles.formTitle}>
                    {showcaseForm.id
                      ? 'แก้ไขข้อมูลรูปภาพ'
                      : 'เพิ่มรูปภาพกิจกรรม / ผู้บริหารใหม่'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsShowcaseFormOpen(false)}
                    className={styles.iconCloseBtn}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>ตำแหน่งแสดงผล *</label>
                    <select
                      value={showcaseForm.kind}
                      onChange={(e) =>
                        setShowcaseForm({
                          ...showcaseForm,
                          kind: e.target.value as ShowcaseKind,
                        })
                      }
                      className={styles.fieldInput}
                    >
                      <option value="activity">
                        แกลเลอรีภาพกิจกรรมโรงพยาบาล (การ์ดซ้าย)
                      </option>
                      <option value="executive">
                        ผู้บริหารโรงพยาบาล (การ์ดขวา)
                      </option>
                    </select>
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>
                      ชื่อกิจกรรม / ชื่อ-นามสกุลผู้บริหาร *
                    </label>
                    <input
                      type="text"
                      required
                      value={showcaseForm.title}
                      onChange={(e) =>
                        setShowcaseForm({
                          ...showcaseForm,
                          title: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>
                      คำบรรยายใต้ภาพ / ตำแหน่งผู้บริหาร
                    </label>
                    <input
                      type="text"
                      value={showcaseForm.subtitle}
                      onChange={(e) =>
                        setShowcaseForm({
                          ...showcaseForm,
                          subtitle: e.target.value,
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={styles.formField}>
                    <label className={styles.fieldLabel}>ลำดับการแสดงผล</label>
                    <input
                      type="number"
                      min={1}
                      value={showcaseForm.displayOrder}
                      onChange={(e) =>
                        setShowcaseForm({
                          ...showcaseForm,
                          displayOrder: Number(e.target.value),
                        })
                      }
                      className={styles.fieldInput}
                    />
                  </div>

                  <div className={`${styles.formField} ${styles.spanTwo}`}>
                    <label className={styles.fieldLabel}>
                      เลือกรูปภาพจากเครื่อง (.jpg, .png, .webp)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadShowcaseImage}
                      className={styles.fieldInput}
                    />
                    <input
                      type="text"
                      value={showcaseForm.imageUrl}
                      onChange={(e) =>
                        setShowcaseForm({
                          ...showcaseForm,
                          imageUrl: e.target.value,
                        })
                      }
                      placeholder="หรือวางลิงก์รูปภาพ URL"
                      className={styles.fieldInput}
                    />
                  </div>
                </div>

                <div className={styles.formActionsRow}>
                  <button
                    type="button"
                    onClick={() => setIsShowcaseFormOpen(false)}
                    className={styles.cancelBtn}
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className={styles.saveSubmitBtn}
                  >
                    <Save size={16} />
                    <span>{isSaving ? 'กำลังอัปโหลด...' : 'บันทึกรูปภาพ'}</span>
                  </button>
                </div>
              </form>
            )}

            <div className={styles.tableWrapper}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>ชื่อกิจกรรม / ผู้บริหาร</th>
                    <th>ประเภท</th>
                    <th>สถานะรูปภาพ</th>
                    <th>จัดการ (CRUD)</th>
                  </tr>
                </thead>
                <tbody>
                  {showcaseItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className={styles.tableTitleCell}>
                          <span className={styles.rowTitleText}>
                            {item.title}
                          </span>
                          <span className={styles.rowSubText}>
                            {item.subtitle}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span
                          className={
                            item.kind === 'executive'
                              ? styles.statusPillInternal
                              : styles.statusPillOpen
                          }
                        >
                          {item.kind === 'executive'
                            ? 'ผู้บริหารโรงพยาบาล'
                            : 'ภาพกิจกรรม'}
                        </span>
                      </td>
                      <td>
                        {item.imageUrl ? 'อัปโหลดรูปแล้ว' : 'ยังไม่มีรูปภาพ'}
                      </td>
                      <td>
                        <div className={styles.rowActionButtons}>
                          <button
                            type="button"
                            onClick={() => handleOpenEditShowcase(item)}
                            className={styles.editRowBtn}
                          >
                            <Pencil size={14} />
                            <span>แก้ไข</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteShowcase(item)}
                            className={styles.deleteRowBtn}
                          >
                            <Trash2 size={14} />
                            <span>ลบ</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ====================================== */}
        {/* =========Code ส่วนของ TAB 6: Admin Audit Log =============== */}
        {/* ====================================== */}
        {activeTab === 'logs' && (
          <section className={styles.crudPanel}>
            <div className={styles.panelHeader}>
              <div>
                <h2 className={styles.panelTitle}>
                  บันทึกประวัติผู้แก้ไขข้อมูล (Admin Audit Log)
                </h2>
                <p className={styles.panelSub}>
                  ตรวจสอบรายการเพิ่ม แก้ไข หรือลบข้อมูลในระบบทั้งหมด
                </p>
              </div>
            </div>

            <div className={styles.tableWrapper}>
              <table className={styles.adminTable}>
                <thead>
                  <tr>
                    <th>วัน-เวลา</th>
                    <th>ผู้ดำเนินการ</th>
                    <th>รายการดำเนินการ</th>
                    <th>หัวข้อเป้าหมาย</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td>{log.timestamp}</td>
                      <td>{log.actor}</td>
                      <td>
                        <span className={styles.logActionPill}>
                          {log.action}
                        </span>
                      </td>
                      <td className={styles.rowTitleText}>{log.targetTitle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};