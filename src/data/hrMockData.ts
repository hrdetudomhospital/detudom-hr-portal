// ======================================
// =========Code ส่วนของ Import Types ===============
// ======================================
// ======================================
// =========Code ส่วนของ Import Types ===============
// ======================================
import type {
  PersonnelStats,
  HospitalBanner,
  DirectorProfile,
  RecruitmentPost,
  HrDocumentItem,
  OrgDivision,
  HospitalContactInfo,
  AuditLogEntry,
} from '../types/hr.types';

// ======================================
// =========Code ส่วนของ Constants & Official Links ===============
// ======================================
export const OFFICIAL_LINKS = {
  GOOGLE_FORM_SHORT: 'https://forms.gle/yTzuTk1vjmovzkB5A',
  GOOGLE_FORM_FULL:
    'https://docs.google.com/forms/d/e/1FAIpQLSdWQ_5ZC7f-Mh36PMYgKDYVDpRUf8x9zypjE4EXbY5ppw86Yg/viewform',
  HOSPITAL_MAIN_WEB: 'https://www.detudomhospital.org/',
  LOGO_PATH: '/images/logo-detudom.png',
};

export const STAFF_DEMO_PIN = '1234';

export const BANK_PAYMENT_INFO = {
  bankName: 'ธนาคารกรุงไทย จำกัด (มหาชน) สาขาเดชอุดม',
  accountName: 'โรงพยาบาลสมเด็จพระยุพราชเดชอุดม',
  accountNumber: '317-1-02034-3',
  feeRules: 'ค่าสมัครวุฒิ ม.3/ม.6 จำนวน 50 บาท / วุฒิปริญญาตรี จำนวน 100 บาท (ไม่คืนเงินทุกกรณี)',
  walkInLocation: 'กลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3 โรงพยาบาลสมเด็จพระยุพราชเดชอุดม',
};

// ======================================
// =========Code ส่วนของ Hero Stats, Banners & Director ===============
// ======================================
export const PERSONNEL_STATS_2569: PersonnelStats = {
  year: '2569',
  total: 1248,
  doctorsAndDentists: 96,
  registeredNurses: 485,
  alliedHealthAndSupport: 667,
};

export const HOSPITAL_BANNERS: HospitalBanner[] = [
  {
    id: 'banner-1',
    title: 'คลินิกกุมารเวชกรรม โรงพยาบาลสมเด็จพระยุพราชเดชอุดม',
    subtitle: 'ภาพทีมแพทย์และบุคลากรทางการแพทย์ของโรงพยาบาล',
    imageUrl: '/images/banner-pediatric.jpg',
  },
  {
    id: 'banner-2',
    title: "นัดหมอออนไลน์ง่ายๆ ที่ รพ.สมเด็จพระยุพราชเดชอุดม ผ่าน 'หมอพร้อม'",
    subtitle: 'อินโฟกราฟิก 5 ขั้นตอนการนัดหมายออนไลน์และคลินิกที่เปิดให้บริการ',
    imageUrl: '/images/banner-morprom.jpg',
  },
];

export const DIRECTOR_PROFILE: DirectorProfile = {
  name: 'นายประเสริฐ ศรีสารคาม',
  position: 'ผู้อำนวยการโรงพยาบาลสมเด็จพระยุพราชเดชอุดม',
  imageUrl: '/images/director-prasert.jpg',
  hospitalWebsiteUrl: 'https://www.detudomhospital.org/',
};

// ======================================
// =========Code ส่วนของ Recruitment & Scholarship Data (6 รายการจริง) ===============
// ======================================
export const INITIAL_RECRUITMENT_POSTS: RecruitmentPost[] = [
  {
    id: 'post-scholarship-2570',
    category: 'scholarship',
    announcedDate: '16 พฤศจิกายน พ.ศ. 2569',
    title: 'ทุนสนับสนุนการศึกษา หลักสูตรพยาบาลศาสตรบัณฑิต (หลักสูตร 4 ปี) ประจำปีการศึกษา 2570',
    department: 'วิทยาลัยในสังกัดสถาบันพระบรมราชชนก',
    employmentType: 'ทุนการศึกษา (เงินบำรุง รพร.เดชอุดม)',
    positionsCount: 20,
    compensation: '40,000 บาท / คน / ปีการศึกษา (ตลอดระยะเวลาตามหลักสูตร)',
    obligationNote: 'เมื่อสำเร็จการศึกษาต้องกลับมาปฏิบัติงานชดใช้ทุน ณ รพร.เดชอุดม ไม่ต่ำกว่าระยะเวลาที่ได้รับทุน',
    applicationPeriod: '17 – 23 พฤศจิกายน 2569 เวลา 08.30 – 16.30 น. (ในวันเวลาราชการ)',
    deadlineIso: '2026-11-23',
    applicationFee: 0,
    applicationMethod: 'walk_in_only',
    qualifications: [
      'สัญชาติไทย อายุ 16–35 ปีบริบูรณ์ ส่วนสูงไม่ต่ำกว่า 150 ซม.',
      'เรียนรายวิชาวิทยาศาสตร์และเทคโนโลยี ≥ 22 หน่วยกิต, คณิตศาสตร์ ≥ 12 หน่วยกิต, ภาษาอังกฤษ ≥ 6 หน่วยกิต',
      'ยื่นแบบแสดงความประสงค์ฯ ด้วยตนเองเท่านั้น ที่กลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3',
    ],
    scholarshipRounds: [
      {
        roundName: 'รอบที่ 1 Portfolio',
        requirement: 'กำลังเรียน ม.6 GPAX 5 เทอม ≥ 3.25 และ GPA กลุ่มสาระวิทย์/คณิต/อังกฤษ ≥ 3.25',
      },
      {
        roundName: 'รอบที่ 2 Quota',
        requirement: 'กำลังเรียนหรือจบ ม.6 GPAX 5 หรือ 6 เทอม ≥ 3.00 และผลสอบ TGAT (รหัส 90) ≥ ร้อยละ 5',
      },
      {
        roundName: 'รอบที่ 3 Admission',
        requirement:
          'จบ ม.6 GPAX ≥ 2.50, TGAT ≥ ร้อยละ 5 และ A-Level 7 วิชา (61, 64, 65, 66, 70, 81, 82) ทุกรายวิชา ≥ ร้อยละ 5',
      },
      {
        roundName: 'รอบที่ 4 รับตรงอิสระ',
        requirement: 'จบ ม.6 GPAX ≥ 2.50 และ GPA กลุ่มสาระวิทย์/คณิต/อังกฤษ ≥ 2.50',
      },
    ],
    evaluationCriteria: [
      'สอบสัมภาษณ์ คะแนนเต็ม 100 คะแนน (เกณฑ์ผ่านไม่ต่ำกว่าร้อยละ 60)',
    ],
    scholarshipTimeline: [
      'ประกาศรายชื่อผู้มีสิทธิคัดเลือก: 24 พฤศจิกายน 2569 ทาง www.detudomhospital.org',
      'สอบสัมภาษณ์: 26 พฤศจิกายน 2569 เวลา 08.00 น. เป็นต้นไป ณ ห้องประชุม ชั้น 4 อาคาร 5',
      'ประกาศรายชื่อผู้มีสิทธิรับทุน: ภายในวันที่ 27 พฤศจิกายน 2569',
      'รับหนังสือรับรองการให้ทุน: ภายในวันที่ 30 พฤศจิกายน 2569 ณ กลุ่มงานทรัพยากรบุคคล ชั้น 3 อาคาร 5',
      'ทำสัญญารับทุน: ภายใน 30 วัน หลังจากยืนยันสิทธิ์เข้าศึกษา',
    ],
    requiredDocuments: [
      '1. แฟ้มสะสมผลงาน (Portfolio)',
      '2. แบบแสดงความประสงค์ฯ ติดรูปถ่ายขนาด 1 นิ้ว',
      '3. สำเนาบัตรประจำตัวประชาชน (นักเรียน บิดา มารดา/ผู้ปกครอง)',
      '4. สำเนาทะเบียนบ้าน (นักเรียน บิดา มารดา/ผู้ปกครอง)',
      '5. สำเนาใบรายงานผลการศึกษา (ปพ.1)',
      '6. หนังสือรับรองความประพฤติ',
      '7. สำเนาหลักฐานการเปลี่ยนชื่อ-สกุล (ถ้ามี)',
    ],
    isAmended: false,
  },
  {
    id: 'post-med-tech-01',
    category: 'temporary_staff',
    announcedDate: '13 พฤศจิกายน พ.ศ. 2569',
    title: 'นักเทคนิคการแพทย์',
    department: 'กลุ่มงานเทคนิคการแพทย์และพยาธิวิทยาคลินิก',
    employmentType: 'ลูกจ้างชั่วคราว (รายวัน) เงินนอกงบประมาณ ประเภทเงินบำรุง',
    positionsCount: 1,
    compensation: 'วันละ 789.13 บาท',
    contractNote: 'สัญญาจ้างถึง 30 ก.ย. 2570 (ต่อสัญญาได้คราวละ 1 ปี)',
    applicationPeriod: '16 – 30 พฤศจิกายน 2569',
    deadlineIso: '2026-11-30',
    applicationFee: 100,
    applicationMethod: 'online_or_walk_in',
    qualifications: [
      'เพศชาย/หญิง อายุ 18–35 ปี',
      'วุฒิปริญญาตรีสาขาเทคนิคการแพทย์',
      'ได้รับใบอนุญาตประกอบโรคศิลปะสาขาเทคนิคการแพทย์ หรือใบอนุญาตประกอบวิชาชีพเทคนิคการแพทย์ของสภาเทคนิคการแพทย์',
    ],
    evaluationCriteria: [
      'ครั้งที่ 1: สอบข้อเขียน (100 คะแนน) + สอบปฏิบัติคอมพิวเตอร์ MS Word, MS Excel (100 คะแนน) รวม 200 คะแนน',
      'ครั้งที่ 2: สอบสัมภาษณ์ (100 คะแนน) รวมทั้งหมด 300 คะแนน (เกณฑ์ผ่านแต่ละครั้งไม่ต่ำกว่าร้อยละ 60)',
    ],
    isAmended: false,
  },
  {
    id: 'post-nurse-02',
    category: 'temporary_staff',
    announcedDate: '17 พฤศจิกายน พ.ศ. 2569',
    title: 'พยาบาลวิชาชีพ',
    department: 'กลุ่มการพยาบาล',
    employmentType: 'ลูกจ้างชั่วคราว (รายวัน) เงินนอกงบประมาณ ประเภทเงินบำรุง',
    positionsCount: 6,
    compensation: 'วันละ 850 บาท',
    contractNote: 'สัญญาจ้างถึง 30 ก.ย. 2570 (ต่อสัญญาได้คราวละ 1 ปี)',
    applicationPeriod: '23 พฤศจิกายน – 8 ธันวาคม 2569',
    deadlineIso: '2026-12-08',
    applicationFee: 100,
    applicationMethod: 'online_or_walk_in',
    qualifications: [
      'เพศชาย/หญิง อายุ 18–35 ปี',
      'วุฒิปริญญาตรีสาขาวิชาพยาบาลศาสตร์',
      'ได้รับใบอนุญาตประกอบวิชาชีพสาขาการพยาบาล หรือสาขาการพยาบาลและการผดุงครรภ์ชั้นหนึ่ง',
    ],
    evaluationCriteria: [
      'สอบสัมภาษณ์ (100 คะแนน) เกณฑ์ผ่านไม่ต่ำกว่าร้อยละ 60',
    ],
    isAmended: false,
  },
  {
    id: 'post-nurse-aide-03',
    category: 'temporary_staff',
    announcedDate: '17 พฤศจิกายน พ.ศ. 2569',
    title: 'พนักงานช่วยเหลือคนไข้ (ภารกิจด้านการพยาบาล)',
    department: 'กลุ่มการพยาบาล',
    employmentType: 'ลูกจ้างชั่วคราว (รายวัน) เงินบำรุง',
    positionsCount: 2,
    compensation: 'วันละ 457.39 บาท',
    applicationPeriod: '23 พฤศจิกายน – 8 ธันวาคม 2569',
    deadlineIso: '2026-12-08',
    applicationFee: 50,
    applicationMethod: 'online_or_walk_in',
    qualifications: [
      'เพศหญิง อายุ 18–35 ปี ส่วนสูงตั้งแต่ 150 ซม. ขึ้นไป',
      'วุฒิประกาศนียบัตรมัธยมศึกษาตอนปลาย (ม.6) หรือเทียบเท่า',
    ],
    evaluationCriteria: [
      'สอบสัมภาษณ์ (100 คะแนน) เกณฑ์ผ่านไม่ต่ำกว่าร้อยละ 60',
    ],
    isAmended: false,
  },
  {
    id: 'post-psych-aide-04',
    category: 'temporary_staff',
    announcedDate: '17 พฤศจิกายน พ.ศ. 2569',
    title: 'พนักงานช่วยเหลือคนไข้ (กลุ่มงานจิตเวชและยาเสพติด)',
    department: 'กลุ่มงานจิตเวชและยาเสพติด',
    employmentType: 'ลูกจ้างชั่วคราว (รายวัน) เงินบำรุง',
    positionsCount: 1,
    compensation: 'วันละ 457.39 บาท',
    applicationPeriod: '23 พฤศจิกายน – 8 ธันวาคม 2569',
    deadlineIso: '2026-12-08',
    applicationFee: 50,
    applicationMethod: 'online_or_walk_in',
    qualifications: [
      'เพศชาย อายุ 18–35 ปี ส่วนสูงตั้งแต่ 150 ซม. ขึ้นไป',
      'วุฒิประกาศนียบัตรมัธยมศึกษาตอนปลาย (ม.6) หรือเทียบเท่า',
    ],
    evaluationCriteria: [
      'ครั้งที่ 1: สอบข้อเขียน (100 คะแนน) + สอบปฏิบัติคอมพิวเตอร์ MS Word, MS Excel (100 คะแนน) = 200 คะแนน',
      'ครั้งที่ 2: สอบสัมภาษณ์ (100 คะแนน) รวม 300 คะแนน (เกณฑ์ผ่าน ≥ ร้อยละ 60)',
    ],
    isAmended: false,
  },
  {
    id: 'post-service-worker-05',
    category: 'temporary_staff',
    announcedDate: '17 พฤศจิกายน พ.ศ. 2569',
    title: 'พนักงานบริการ (กลุ่มการพยาบาล)',
    department: 'กลุ่มการพยาบาล',
    employmentType: 'ลูกจ้างชั่วคราว (รายวัน) เงินบำรุง',
    positionsCount: 1,
    compensation: 'วันละ 457.39 บาท',
    applicationPeriod: '23 พฤศจิกายน – 8 ธันวาคม 2569',
    deadlineIso: '2026-12-08',
    applicationFee: 50,
    applicationMethod: 'online_or_walk_in',
    qualifications: [
      'เพศชาย อายุ 18–35 ปี',
      'วุฒิประกาศนียบัตรมัธยมศึกษาตอนปลาย (ม.6) หรือเทียบเท่า (จัด-จ่าย และดูแลการเบิกเวชภัณฑ์มิใช่ยา และงานบริการทั่วไป)',
    ],
    evaluationCriteria: [
      'สอบสัมภาษณ์ (100 คะแนน) เกณฑ์ผ่านไม่ต่ำกว่าร้อยละ 60',
    ],
    isAmended: false,
  },
];

// ======================================
// =========Code ส่วนของ Document Center Data (10 รายการ) ===============
// ======================================
export const HR_DOCUMENTS: HrDocumentItem[] = [
  // หมวดบุคคลภายนอก (Public)
  {
    id: 'doc-pub-1',
    title: 'แบบแสดงความประสงค์รับการสนับสนุนทุนการศึกษา (หลักสูตรพยาบาลศาสตรบัณฑิต ปีการศึกษา 2570)',
    audience: 'public',
    pdfUrl: '/docs/scholarship-form-2570.pdf',
    wordUrl: '/docs/scholarship-form-2570.docx',
    updatedAt: '16 พ.ย. 2569',
  },
  {
    id: 'doc-pub-2',
    title: 'ใบสมัครลูกจ้างชั่วคราว รายวัน รายเดือน (รพร.เดชอุดม)',
    audience: 'public',
    pdfUrl: '/docs/temp-staff-application.pdf',
    wordUrl: '/docs/temp-staff-application.docx',
    updatedAt: '13 พ.ย. 2569',
  },
  {
    id: 'doc-pub-3',
    title: 'ใบสมัครเข้ารับการคัดเลือกเป็นบุคคลภายนอก / พกส. / ลูกจ้างชั่วคราว',
    audience: 'public',
    pdfUrl: '/docs/external-selection-form.pdf',
    wordUrl: '/docs/external-selection-form.docx',
    updatedAt: '13 พ.ย. 2569',
  },
  {
    id: 'doc-pub-4',
    title: 'แบบฟอร์มขอโอนย้ายข้าราชการมาปฏิบัติงาน ณ รพร.เดชอุดม',
    audience: 'public',
    pdfUrl: '/docs/civil-servant-transfer.pdf',
    wordUrl: '/docs/civil-servant-transfer.docx',
    updatedAt: '01 พ.ย. 2569',
  },
  {
    id: 'doc-pub-5',
    title: 'คู่มือสิทธิประโยชน์และสวัสดิการเบื้องต้นสำหรับบุคลากรใหม่',
    audience: 'public',
    pdfUrl: '/docs/new-staff-welfare-guide.pdf',
    updatedAt: '01 พ.ย. 2569',
  },

  // หมวดบุคลากรภายใน (Internal - PIN: 1234)
  {
    id: 'doc-int-1',
    title: 'แบบฟอร์มใบลาป่วย ลาคลอดบุตร ลากิจส่วนตัว (แบบมาตรฐานราชการ)',
    audience: 'internal',
    pdfUrl: '/docs/sick-personal-leave.pdf',
    wordUrl: '/docs/sick-personal-leave.docx',
    updatedAt: '01 ต.ค. 2569',
  },
  {
    id: 'doc-int-2',
    title: 'แบบฟอร์มใบลาพักผ่อนประจำปี และแบบมอบหมายงานระหว่างลา',
    audience: 'internal',
    pdfUrl: '/docs/annual-leave-delegation.pdf',
    wordUrl: '/docs/annual-leave-delegation.docx',
    updatedAt: '01 ต.ค. 2569',
  },
  {
    id: 'doc-int-3',
    title: 'คำร้องขอหนังสือรับรองเงินเดือน / หนังสือรับรองการปฏิบัติงาน',
    audience: 'internal',
    pdfUrl: '/docs/salary-certificate-request.pdf',
    wordUrl: '/docs/salary-certificate-request.docx',
    updatedAt: '15 ต.ค. 2569',
  },
  {
    id: 'doc-int-4',
    title: 'แบบฟอร์มขอเบิกสวัสดิการค่ารักษาพยาบาลและค่าเล่าเรียนบุตร (แบบ 7131 / 7223)',
    audience: 'internal',
    pdfUrl: '/docs/medical-tuition-claim-7131-7223.pdf',
    wordUrl: '/docs/medical-tuition-claim-7131-7223.docx',
    updatedAt: '20 ต.ค. 2569',
  },
  {
    id: 'doc-int-5',
    title: 'คู่มือการปฏิบัติงาน (SOP) การประเมินผลการปฏิบัติราชการ (PA) ปี 2570',
    audience: 'internal',
    pdfUrl: '/docs/sop-pa-evaluation-2570.pdf',
    wordUrl: '/docs/sop-pa-evaluation-2570.docx',
    updatedAt: '05 พ.ย. 2569',
  },
];

// ======================================
// =========Code ส่วนของ Vision, Mission, Org Structure & Contact ===============
// ======================================
export const HR_VISION =
  'เป็นศูนย์กลางการบริหารทรัพยากรบุคคลภาครัฐสมัยใหม่ สร้างคนดี คนเก่ง มีความสุข เพื่อบริการสุขภาพที่เป็นเลิศของชุมชน';

export const HR_MISSIONS: string[] = [
  'สรรหาและบรรจุแต่งตั้งอย่างโปร่งใส',
  'พัฒนาศักยภาพบุคลากร (HRD)',
  'ดูแลสิทธิประโยชน์และสวัสดิการ',
  'ฐานข้อมูลสารสนเทศ HR แม่นยำ',
];

export const HR_HEAD_TITLE = 'หัวหน้ากลุ่มงานทรัพยากรบุคคล (นักทรัพยากรบุคคลชำนาญการพิเศษ)';

export const HR_DIVISIONS: OrgDivision[] = [
  {
    id: 'div-1',
    number: 1,
    name: 'งานสรรหาและบรรจุแต่งตั้ง',
    description: 'บริหารอัตรากำลัง การสอบคัดเลือก บรรจุแต่งตั้ง โอนย้าย และสัญญาจ้างบุคลากร',
  },
  {
    id: 'div-2',
    number: 2,
    name: 'งานพัฒนาทรัพยากรบุคคล HRD',
    description: 'วางแผนฝึกอบรม ประชุมวิชาการ ทุนการศึกษา และประเมินผลการปฏิบัติราชการ (PA)',
  },
  {
    id: 'div-3',
    number: 3,
    name: 'งานวินัย สวัสดิการและสิทธิประโยชน์',
    description: 'ดูแลสิทธิสวัสดิการค่ารักษาพยาบาล ค่าเล่าเรียนบุตร การลา และวินัยข้าราชการ',
  },
  {
    id: 'div-4',
    number: 4,
    name: 'งานข้อมูลสารสนเทศและทะเบียนประวัติ',
    description: 'จัดทำฐานข้อมูลบุคลากร ก.พ.7 อิเล็กทรอนิกส์ หนังสือรับรอง และสถิติกำลังคน',
  },
];

export const HOSPITAL_CONTACT: HospitalContactInfo = {
  departmentName: 'กลุ่มงานทรัพยากรบุคคล (อาคารอำนวยการ ชั้น 3) โรงพยาบาลสมเด็จพระยุพราชเดชอุดม',
  address: '299 หมู่ 19 ต.เมืองเดช อ.เดชอุดม จ.อุบลราชธานี 34160',
  phones: ['045-362028', '045-361133-4', '045-361971'],
  fax: '0-4536-2099',
  emails: ['hr@detudomhospital.go.th', 'hr.detudom@moph.go.th'],
  website: 'https://www.detudomhospital.org/',
};

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '17 พ.ย. 2569 16:15 น.',
    actor: 'Admin HR (อาคาร 5 ชั้น 3)',
    action: 'เผยแพร่ประกาศรับสมัครลูกจ้างชั่วคราว 4 ตำแหน่ง (10 อัตรา)',
    targetTitle: 'พยาบาลวิชาชีพ, พนักงานช่วยเหลือคนไข้, พนักงานบริการ',
  },
  {
    id: 'log-2',
    timestamp: '16 พ.ย. 2569 14:30 น.',
    actor: 'Admin HR (งาน HRD)',
    action: 'เปิดรับสมัครทุนการศึกษาพยาบาลศาสตรบัณฑิต ปีการศึกษา 2570',
    targetTitle: 'ทุนสนับสนุนการศึกษา (20 ทุน)',
  },
];