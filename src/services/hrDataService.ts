// ======================================
// =========Code ส่วนของ Import & Storage Keys ===============
// ======================================
import { supabase, isSupabaseConfigured } from './supabaseClient';
import {
  INITIAL_RECRUITMENT_POSTS,
  HR_DOCUMENTS,
  INITIAL_AUDIT_LOGS,
} from '../data/hrMockData';
import type {
  RecruitmentPost,
  HrDocumentItem,
  HrNewsItem,
  ExamResultItem,
  ShowcaseItem,
  AuditLogEntry,
} from '../types/hr.types';

const STORAGE_KEYS = {
  posts: 'detudom_hr_posts_v1',
  docs: 'detudom_hr_docs_v1',
  news: 'detudom_hr_news_v1',
  exams: 'detudom_hr_exams_v1',
  showcase: 'detudom_hr_showcase_v1',
  logs: 'detudom_hr_logs_v1',
};

// ======================================
// =========Code ส่วนของ Initial Seed Data (News, Exams, Showcase) ===============
// ======================================
export const INITIAL_HR_NEWS: HrNewsItem[] = [
  {
    id: 'news-1',
    category: 'training',
    title: 'โครงการอบรมเชิงปฏิบัติการ Smart HR & Digital Literacy ประจำปีงบประมาณ 2570',
    summary:
      'ขอเชิญบุคลากรทุกกลุ่มงานเข้าร่วมอบรมการใช้งานระบบสารสนเทศโรงพยาบาลและแนวทาง Hospital Excellence',
    content:
      'กลุ่มงานทรัพยากรบุคคล โรงพยาบาลสมเด็จพระยุพราชเดชอุดม จัดอบรมเชิงปฏิบัติการพัฒนาทักษะดิจิทัลและการบริการที่เป็นเลิศ เพื่อยกระดับคุณภาพการทำงานของบุคลากรทุกสายวิชาชีพ',
    publishedDate: '17 พฤศจิกายน 2569',
    eventLocation: 'ห้องประชุมชั้น 4 อาคารผู้ป่วยนอก รพร.เดชอุดม',
  },
  {
    id: 'news-2',
    category: 'circular',
    title: 'แจ้งแนวทางการยื่นขอหนังสือรับรองเงินเดือนและสวัสดิการรักษาพยาบาลผ่านระบบออนไลน์',
    summary:
      'บุคลากรสามารถดาวน์โหลดแบบฟอร์มและยื่นคำร้องล่วงหน้าผ่านช่องทาง E-Services ลดระยะเวลารอคอย',
    content:
      'เพื่ออำนวยความสะดวกแก่ข้าราชการ พนักงานราชการ และลูกจ้างทุกประเภท สามารถยื่นแบบคำขอหนังสือรับรองเงินเดือนและสิทธิสวัสดิการได้ตั้งแต่เวลา 08.30 – 16.30 น. ในวันราชการ',
    publishedDate: '12 พฤศจิกายน 2569',
    eventLocation: 'กลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3',
  },
];

export const INITIAL_EXAM_RESULTS: ExamResultItem[] = [
  {
    id: 'exam-1',
    stage: 'eligible_list',
    title: 'ประกาศรายชื่อผู้มีสิทธิ์เข้ารับการประเมินความรู้ความสามารถ (สอบสัมภาษณ์) ตำแหน่งพยาบาลวิชาชีพ',
    department: 'กลุ่มการพยาบาล',
    examDateTime: 'วันที่ 28 พฤศจิกายน 2569 เวลา 09.00 น. เป็นต้นไป',
    examLocation: 'ห้องประชุมกลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3 รพร.เดชอุดม',
    publishedDate: '20 พฤศจิกายน 2569',
    note: 'ให้ผู้มีสิทธิ์สอบนำบัตรประจำตัวประชาชนฉบับจริงมารายงานตัวก่อนเวลาสอบ 30 นาที',
  },
  {
    id: 'exam-2',
    stage: 'final_result',
    title: 'ประกาศรายชื่อผู้ผ่านการคัดเลือกเป็นลูกจ้างชั่วคราว (รายวัน) ตำแหน่งพนักงานช่วยเหลือคนไข้',
    department: 'กลุ่มการพยาบาล',
    examDateTime: 'รายงานตัวเริ่มปฏิบัติงาน วันที่ 1 ธันวาคม 2569 เวลา 08.30 น.',
    examLocation: 'กลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3 รพร.เดชอุดม',
    publishedDate: '18 พฤศจิกายน 2569',
    note: 'บัญชีรายชื่อผู้ผ่านการคัดเลือกมีอายุ 1 ปี นับตั้งแต่วันประกาศขึ้นบัญชี',
  },
];

export const INITIAL_SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'show-act-1',
    kind: 'activity',
    title: 'กิจกรรมพัฒนาศักยภาพบุคลากรและสร้างเสริมวัฒนธรรมโรงพยาบาลคุณธรรม',
    subtitle: 'คลินิกและบริการทางการแพทย์ • Smart Hospital • พัฒนาคุณภาพอย่างต่อเนื่อง',
    imageUrl: '',
    displayOrder: 1,
  },
  {
    id: 'show-act-2',
    kind: 'activity',
    title: 'โครงการปฐมนิเทศบุคลากรใหม่และเสริมสร้างความปลอดภัยในการทำงาน (Safety Hospital)',
    subtitle: 'กลุ่มงานทรัพยากรบุคคล โรงพยาบาลสมเด็จพระยุพราชเดชอุดม',
    imageUrl: '',
    displayOrder: 2,
  },
  {
    id: 'show-exec-1',
    kind: 'executive',
    title: 'ผู้อำนวยการโรงพยาบาลสมเด็จพระยุพราชเดชอุดม',
    subtitle: 'คณะผู้บริหารโรงพยาบาลสมเด็จพระยุพราชเดชอุดม จังหวัดอุบลราชธานี',
    imageUrl: '',
    displayOrder: 1,
  },
];

// ======================================
// =========Code ส่วนของ File Upload to Supabase Storage ===============
// ======================================
export const uploadHrFileToStorage = async (file: File): Promise<string> => {
  if (isSupabaseConfigured && supabase) {
    const cleanExt = file.name.split('.').pop() || 'bin';
    const filePath = `uploads/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${cleanExt}`;

    const { error } = await supabase.storage
      .from('hr-files')
      .upload(filePath, file, { upsert: true });

    if (!error) {
      const { data } = supabase.storage.from('hr-files').getPublicUrl(filePath);
      return data.publicUrl;
    }
    console.error('Supabase Storage Upload Error:', error);
  }

  return URL.createObjectURL(file);
};

// ======================================
// =========Code ส่วนของ Recruitment Posts CRUD ===============
// ======================================
export const fetchRecruitmentPosts = async (): Promise<RecruitmentPost[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('hr_recruitment_posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        category: row.category,
        announcedDate: row.announced_date,
        title: row.title,
        department: row.department,
        employmentType: row.employment_type,
        positionsCount: row.positions_count,
        compensation: row.compensation,
        contractNote: row.contract_note || undefined,
        obligationNote: row.obligation_note || undefined,
        applicationPeriod: row.application_period,
        deadlineIso: row.deadline_iso,
        applicationFee: row.application_fee,
        applicationMethod: row.application_method,
        qualifications: row.qualifications || [],
        evaluationCriteria: row.evaluation_criteria || [],
        scholarshipRounds: row.scholarship_rounds || undefined,
        scholarshipTimeline: row.scholarship_timeline || undefined,
        requiredDocuments: row.required_documents || undefined,
        isAmended: Boolean(row.is_amended),
      }));
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.posts);
  return cached ? (JSON.parse(cached) as RecruitmentPost[]) : INITIAL_RECRUITMENT_POSTS;
};

export const saveRecruitmentPost = async (
  post: RecruitmentPost,
  currentList: RecruitmentPost[]
): Promise<RecruitmentPost[]> => {
  const exists = currentList.some((item) => item.id === post.id);
  const updatedList = exists
    ? currentList.map((item) => (item.id === post.id ? post : item))
    : [post, ...currentList];

  localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_recruitment_posts').upsert({
      id: post.id,
      category: post.category,
      announced_date: post.announcedDate,
      title: post.title,
      department: post.department,
      employment_type: post.employmentType,
      positions_count: post.positionsCount,
      compensation: post.compensation,
      contract_note: post.contractNote || null,
      obligation_note: post.obligationNote || null,
      application_period: post.applicationPeriod,
      deadline_iso: post.deadlineIso,
      application_fee: post.applicationFee,
      application_method: post.applicationMethod,
      qualifications: post.qualifications,
      evaluation_criteria: post.evaluationCriteria,
      scholarship_rounds: post.scholarshipRounds || null,
      scholarship_timeline: post.scholarshipTimeline || null,
      required_documents: post.requiredDocuments || null,
      is_amended: post.isAmended,
    });
  }

  return updatedList;
};

export const deleteRecruitmentPost = async (
  postId: string,
  currentList: RecruitmentPost[]
): Promise<RecruitmentPost[]> => {
  const updatedList = currentList.filter((item) => item.id !== postId);
  localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_recruitment_posts').delete().eq('id', postId);
  }

  return updatedList;
};

// ======================================
// =========Code ส่วนของ Documents CRUD ===============
// ======================================
export const fetchHrDocuments = async (): Promise<HrDocumentItem[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('hr_documents')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        title: row.title,
        audience: row.audience,
        pdfUrl: row.pdf_url,
        wordUrl: row.word_url || undefined,
        updatedAt: row.updated_at,
      }));
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.docs);
  return cached ? (JSON.parse(cached) as HrDocumentItem[]) : HR_DOCUMENTS;
};

export const saveHrDocument = async (
  doc: HrDocumentItem,
  currentList: HrDocumentItem[]
): Promise<HrDocumentItem[]> => {
  const exists = currentList.some((item) => item.id === doc.id);
  const updatedList = exists
    ? currentList.map((item) => (item.id === doc.id ? doc : item))
    : [doc, ...currentList];

  localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_documents').upsert({
      id: doc.id,
      title: doc.title,
      audience: doc.audience,
      pdf_url: doc.pdfUrl,
      word_url: doc.wordUrl || null,
      updated_at: doc.updatedAt,
    });
  }

  return updatedList;
};

export const deleteHrDocument = async (
  docId: string,
  currentList: HrDocumentItem[]
): Promise<HrDocumentItem[]> => {
  const updatedList = currentList.filter((item) => item.id !== docId);
  localStorage.setItem(STORAGE_KEYS.docs, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_documents').delete().eq('id', docId);
  }

  return updatedList;
};

// ======================================
// =========Code ส่วนของ News & Training CRUD ===============
// ======================================
export const fetchHrNews = async (): Promise<HrNewsItem[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('hr_news')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        category: row.category,
        title: row.title,
        summary: row.summary,
        content: row.content,
        publishedDate: row.published_date,
        eventLocation: row.event_location || undefined,
        attachmentUrl: row.attachment_url || undefined,
      }));
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.news);
  return cached ? (JSON.parse(cached) as HrNewsItem[]) : INITIAL_HR_NEWS;
};

export const saveHrNewsItem = async (
  news: HrNewsItem,
  currentList: HrNewsItem[]
): Promise<HrNewsItem[]> => {
  const exists = currentList.some((item) => item.id === news.id);
  const updatedList = exists
    ? currentList.map((item) => (item.id === news.id ? news : item))
    : [news, ...currentList];

  localStorage.setItem(STORAGE_KEYS.news, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_news').upsert({
      id: news.id,
      category: news.category,
      title: news.title,
      summary: news.summary,
      content: news.content,
      published_date: news.publishedDate,
      event_location: news.eventLocation || null,
      attachment_url: news.attachmentUrl || null,
    });
  }

  return updatedList;
};

export const deleteHrNewsItem = async (
  newsId: string,
  currentList: HrNewsItem[]
): Promise<HrNewsItem[]> => {
  const updatedList = currentList.filter((item) => item.id !== newsId);
  localStorage.setItem(STORAGE_KEYS.news, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_news').delete().eq('id', newsId);
  }

  return updatedList;
};

// ======================================
// =========Code ส่วนของ Exam Results CRUD (ข้อ 4) ===============
// ======================================
export const fetchExamResults = async (): Promise<ExamResultItem[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('hr_exam_results')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        stage: row.stage,
        title: row.title,
        department: row.department,
        examDateTime: row.exam_date_time,
        examLocation: row.exam_location,
        publishedDate: row.published_date,
        pdfUrl: row.pdf_url || undefined,
        note: row.note || undefined,
      }));
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.exams);
  return cached ? (JSON.parse(cached) as ExamResultItem[]) : INITIAL_EXAM_RESULTS;
};

export const saveExamResult = async (
  exam: ExamResultItem,
  currentList: ExamResultItem[]
): Promise<ExamResultItem[]> => {
  const exists = currentList.some((item) => item.id === exam.id);
  const updatedList = exists
    ? currentList.map((item) => (item.id === exam.id ? exam : item))
    : [exam, ...currentList];

  localStorage.setItem(STORAGE_KEYS.exams, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_exam_results').upsert({
      id: exam.id,
      stage: exam.stage,
      title: exam.title,
      department: exam.department,
      exam_date_time: exam.examDateTime,
      exam_location: exam.examLocation,
      published_date: exam.publishedDate,
      pdf_url: exam.pdfUrl || null,
      note: exam.note || null,
    });
  }

  return updatedList;
};

export const deleteExamResult = async (
  examId: string,
  currentList: ExamResultItem[]
): Promise<ExamResultItem[]> => {
  const updatedList = currentList.filter((item) => item.id !== examId);
  localStorage.setItem(STORAGE_KEYS.exams, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_exam_results').delete().eq('id', examId);
  }

  return updatedList;
};

// ======================================
// =========Code ส่วนของ Showcase Gallery & Executives CRUD (ข้อ 2) ===============
// ======================================
export const fetchShowcaseItems = async (): Promise<ShowcaseItem[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('hr_showcase_items')
      .select('*')
      .order('display_order', { ascending: true });

    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        kind: row.kind,
        title: row.title,
        subtitle: row.subtitle,
        imageUrl: row.image_url,
        displayOrder: row.display_order,
      }));
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.showcase);
  return cached ? (JSON.parse(cached) as ShowcaseItem[]) : INITIAL_SHOWCASE_ITEMS;
};

export const saveShowcaseItem = async (
  item: ShowcaseItem,
  currentList: ShowcaseItem[]
): Promise<ShowcaseItem[]> => {
  const exists = currentList.some((row) => row.id === item.id);
  const updatedList = exists
    ? currentList.map((row) => (row.id === item.id ? item : row))
    : [...currentList, item];

  const sortedList = [...updatedList].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );
  localStorage.setItem(STORAGE_KEYS.showcase, JSON.stringify(sortedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_showcase_items').upsert({
      id: item.id,
      kind: item.kind,
      title: item.title,
      subtitle: item.subtitle,
      image_url: item.imageUrl,
      display_order: item.displayOrder,
    });
  }

  return sortedList;
};

export const deleteShowcaseItem = async (
  itemId: string,
  currentList: ShowcaseItem[]
): Promise<ShowcaseItem[]> => {
  const updatedList = currentList.filter((item) => item.id !== itemId);
  localStorage.setItem(STORAGE_KEYS.showcase, JSON.stringify(updatedList));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_showcase_items').delete().eq('id', itemId);
  }

  return updatedList;
};

// ======================================
// =========Code ส่วนของ Audit Log CRUD ===============
// ======================================
export const fetchAuditLogs = async (): Promise<AuditLogEntry[]> => {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('hr_audit_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (!error && data && data.length > 0) {
      return data.map((row) => ({
        id: row.id,
        timestamp: row.timestamp,
        actor: row.actor,
        action: row.action,
        targetTitle: row.target_title,
      }));
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.logs);
  return cached ? (JSON.parse(cached) as AuditLogEntry[]) : INITIAL_AUDIT_LOGS;
};

export const appendAuditLog = async (
  entry: AuditLogEntry,
  currentLogs: AuditLogEntry[]
): Promise<AuditLogEntry[]> => {
  const updatedLogs = [entry, ...currentLogs];
  localStorage.setItem(STORAGE_KEYS.logs, JSON.stringify(updatedLogs));

  if (isSupabaseConfigured && supabase) {
    await supabase.from('hr_audit_logs').insert({
      id: entry.id,
      timestamp: entry.timestamp,
      actor: entry.actor,
      action: entry.action,
      target_title: entry.targetTitle,
    });
  }

  return updatedLogs;
};