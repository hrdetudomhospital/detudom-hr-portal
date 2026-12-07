// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React from 'react';
import {
  Compass,
  Target,
  UserCheck,
  Award,
  GraduationCap,
  Scale,
  Building,
  CheckCircle2,
} from 'lucide-react';
import styles from './AboutHospitalSection.module.css';

interface DivisionUnit {
  number: string;
  title: string;
  englishSubtitle: string;
  responsibilities: string[];
  icon: React.ReactNode;
}

// ======================================
// =========Code ส่วนของ Organizational Units Data ===============
// ======================================
const HR_DIVISIONS: DivisionUnit[] = [
  {
    number: '01',
    title: 'งานสรรหา บรรจุแต่งตั้ง และอัตรากำลัง',
    englishSubtitle: 'Recruitment, Selection & Manpower Planning',
    icon: <UserCheck size={22} />,
    responsibilities: [
      'วางแผนอัตรากำลังบุคลากรทางการแพทย์และสายสนับสนุนให้สอดคล้องกับภาระงาน',
      'ดำเนินการรับสมัคร สอบคัดเลือก บรรจุแต่งตั้ง และจัดทำสัญญาจ้างลูกจ้างทุกประเภท',
      'บริหารจัดการการย้าย โอน รับโอน และการปรับเปลี่ยนตำแหน่งของข้าราชการและพนักงานราชการ',
    ],
  },
  {
    number: '02',
    title: 'งานทะเบียนประวัติ บำเหน็จความชอบ และสวัสดิการ',
    englishSubtitle: 'Personnel Records, Remuneration & Welfare',
    icon: <Award size={22} />,
    responsibilities: [
      'จัดทำและปรับปรุงฐานข้อมูลทะเบียนประวัติข้าราชการ (ก.พ.7 อิเล็กทรอนิกส์) และบุคลากรทุกสายงาน',
      'พิจารณาเลื่อนเงินเดือน ค่าจ้างประจำ ปีงบประมาณ และการขอพระราชทานเครื่องราชอิสริยาภรณ์',
      'ออกหนังสือรับรองเงินเดือน สิทธิสวัสดิการรักษาพยาบาล และสิทธิประโยชน์บุคลากร',
    ],
  },
  {
    number: '03',
    title: 'งานพัฒนาบุคลากร ฝึกอบรม และทุนการศึกษา',
    englishSubtitle: 'HRD, Training & Scholarships',
    icon: <GraduationCap size={22} />,
    responsibilities: [
      'จัดสรรทุนการศึกษาหลักสูตรพยาบาลศาสตรบัณฑิตและสาขาขาดแคลน พร้อมทำสัญญารับทุน',
      'ส่งเสริมการพัฒนาสมรรถนะบุคลากร การประชุมวิชาการ และการฝึกอบรมเฉพาะทาง',
      'จัดทำแผนพัฒนารายบุคคล (IDP) และปฐมนิเทศบุคลากรใหม่เข้าสู่ระบบบริการสุขภาพ',
    ],
  },
  {
    number: '04',
    title: 'งานวินัย คุณธรรม จริยธรรม และแรงงานสัมพันธ์',
    englishSubtitle: 'Discipline, Ethics & Employee Relations',
    icon: <Scale size={22} />,
    responsibilities: [
      'กำกับดูแลการปฏิบัติตามระเบียบวินัยราชการ จรรยาบรรณวิชาชีพ และเวลาปฏิบัติงาน',
      'เสริมสร้างวัฒนธรรมองค์กรแห่งความสุข (Happy Workplace) และความผูกพันของบุคลากร',
      'ให้คำปรึกษาด้านสิทธิหน้าที่และแก้ไขข้อร้องเรียนของบุคลากรด้วยความเป็นธรรม',
    ],
  },
];

// ======================================
// =========Code ส่วนของ AboutHospitalSection Component ===============
// ======================================
export const AboutHospitalSection: React.FC = () => {
  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <section id="about" className={styles.sectionWrapper}>
      <div className={styles.container}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Section Header =============== */}
        {/* ====================================== */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>
            <Building size={15} />
            <span>เกี่ยวกับกลุ่มงานทรัพยากรบุคคล</span>
          </span>
          <h2 className={styles.sectionTitle}>
            วิสัยทัศน์ พันธกิจ และโครงสร้างการบริหารงาน
          </h2>
          <p className={styles.sectionSubtitle}>
            มุ่งมั่นบริหารทรัพยากรบุคคลด้วยหลักธรรมาภิบาล โปร่งใส ตรวจสอบได้
            เพื่อสนับสนุนบุคลากรโรงพยาบาลสมเด็จพระยุพราชเดชอุดมในการดูแลประชาชนอย่างเต็มศักยภาพ
          </p>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Vision & Mission Cards =============== */}
        {/* ====================================== */}
        <div className={styles.visionMissionGrid}>
          <article className={styles.visionCard}>
            <div className={styles.vmHeader}>
              <div className={styles.vmIconGold}>
                <Compass size={24} />
              </div>
              <div>
                <span className={styles.vmTag}>VISION</span>
                <h3 className={styles.vmTitle}>วิสัยทัศน์กลุ่มงาน</h3>
              </div>
            </div>
            <p className={styles.vmBodyText}>
              “เป็นองค์กรต้นแบบด้านการบริหารและพัฒนาทรัพยากรบุคคลทางการแพทย์ด้วยระบบดิจิทัลที่ทันสมัย
              โปร่งใส เป็นธรรม และสร้างความผาสุกแก่บุคลากรทุกระดับ”
            </p>
          </article>

          <article className={styles.missionCard}>
            <div className={styles.vmHeader}>
              <div className={styles.vmIconEmerald}>
                <Target size={24} />
              </div>
              <div>
                <span className={styles.vmTag}>MISSION</span>
                <h3 className={styles.vmTitle}>พันธกิจหลัก</h3>
              </div>
            </div>
            <ul className={styles.missionList}>
              <li>
                <CheckCircle2 size={17} className={styles.checkIcon} />
                <span>
                  สรรหาและธำรงรักษาบุคลากรที่มีสมรรถนะสูงด้วยระบบคุณธรรมและความโปร่งใส
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} className={styles.checkIcon} />
                <span>
                  พัฒนาระบบฐานข้อมูลบุคลากรและบริการ E-Services ให้สะดวกรวดเร็วลดขั้นตอนเอกสาร
                </span>
              </li>
              <li>
                <CheckCircle2 size={17} className={styles.checkIcon} />
                <span>
                  ส่งเสริมการเรียนรู้ต่อเนื่อง ทุนการศึกษา และสวัสดิการที่มั่นคงแก่บุคลากร
                </span>
              </li>
            </ul>
          </article>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ 4 Divisions Grid =============== */}
        {/* ====================================== */}
        <div className={styles.divisionsBlock}>
          <div className={styles.divisionsHeader}>
            <h3 className={styles.divisionsHeading}>
              โครงสร้างการแบ่งงานภายใน (4 งานหลัก)
            </h3>
            <span className={styles.locationPill}>
              จุดบริการ One-Stop Service ณ อาคาร 5 ชั้น 3
            </span>
          </div>

          <div className={styles.divisionsGrid}>
            {HR_DIVISIONS.map((unit) => (
              <article key={unit.number} className={styles.divisionCard}>
                <div className={styles.divisionCardHeader}>
                  <div className={styles.divisionIconBox}>{unit.icon}</div>
                  <span className={styles.divisionNumber}>งานที่ {unit.number}</span>
                </div>

                <h4 className={styles.divisionTitle}>{unit.title}</h4>
                <p className={styles.divisionEng}>{unit.englishSubtitle}</p>

                <ul className={styles.respList}>
                  {unit.responsibilities.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};