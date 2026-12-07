// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState } from 'react';
import {
  Sparkles,
  Briefcase,
  Building2,
  UserPlus,
  ClipboardCheck,
  FileText,
  Lock,
  Users,
  ArrowRight,
} from 'lucide-react';
import styles from './HeroSection.module.css';
import { OrgStructureModal } from './OrgStructureModal';

interface HeroSectionProps {
  activeJobsCount: number;
  scholarshipCount: number;
  onSelectExamListTab: () => void;
  onSelectInternalDocs: () => void;
}

// ======================================
// =========Code ส่วนของ HeroSection Component ===============
// ======================================
export const HeroSection: React.FC<HeroSectionProps> = ({
  activeJobsCount,
  scholarshipCount,
  onSelectExamListTab,
  onSelectInternalDocs,
}) => {
  const [isOrgModalOpen, setIsOrgModalOpen] = useState<boolean>(false);

  // ======================================
  // =========Code ส่วนของ Navigation Handlers ===============
  // ======================================
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenExamTab = () => {
    onSelectExamListTab();
    scrollToSection('recruitment');
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.heroContainer}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Main Green Banner Card =============== */}
        {/* ====================================== */}
        <div className={styles.mainBannerCard}>
          <div className={styles.bannerLeftColumn}>
            <div className={styles.taglinePill}>
              <Sparkles size={15} />
              <span>Smart HR & People Excellence • โรงพยาบาลคุณธรรม</span>
            </div>

            <h1 className={styles.heroHeadline}>
              มุ่งมั่นพัฒนาศักยภาพคน
              <br />
              ขับเคลื่อนบริการทางการแพทย์
              <br />
              ที่เป็นเลิศอย่างยั่งยืน
            </h1>

            <p className={styles.heroSubcopy}>
              กลุ่มงานทรัพยากรบุคคล โรงพยาบาลสมเด็จพระยุพราชเดชอุดม พร้อมดูแลและสนับสนุนบุคลากรทุกสหวิชาชีพด้วยระบบบริหารจัดการที่ทันสมัย โปร่งใส และใส่ใจคุณภาพชีวิตการทำงาน
            </p>

            <div className={styles.ctaButtonsRow}>
              <button
                type="button"
                onClick={() => scrollToSection('recruitment')}
                className={styles.primaryYellowBtn}
              >
                <Briefcase size={18} />
                <span>ตำแหน่งงาน & ทุนที่เปิดรับสมัคร</span>
                <span className={styles.countChip}>
                  {activeJobsCount} อัตรา • {scholarshipCount} ทุน
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('eservices')}
                className={styles.secondaryGlassBtn}
              >
                <Building2 size={18} />
                <span>บริการบุคลากร (HR E-Services)</span>
              </button>
            </div>
          </div>

          {/* ====================================== */}
          {/* =========Code ส่วนของ Hospital Workforce Card =============== */}
          {/* ====================================== */}
          <div className={styles.workforceGlassCard}>
            <div className={styles.workforceHeader}>
              <div>
                <span className={styles.workforceSub}>ข้อมูลกำลังคนโรงพยาบาล</span>
                <h2 className={styles.workforceTitle}>ภาพรวมบุคลากร ปี 2569</h2>
              </div>
              <div className={styles.workforceIconBox}>
                <Users size={20} />
              </div>
            </div>

            <div className={styles.statsGrid}>
              <div className={styles.statBox}>
                <span className={styles.statLabel}>บุคลากรทั้งหมด</span>
                <div className={styles.statValueRow}>
                  <span className={styles.statNumberHighlight}>1,248</span>
                  <span className={styles.statUnit}>คน</span>
                </div>
              </div>

              <div className={styles.statBox}>
                <span className={styles.statLabel}>แพทย์และทันตแพทย์</span>
                <div className={styles.statValueRow}>
                  <span className={styles.statNumber}>96</span>
                  <span className={styles.statUnit}>คน</span>
                </div>
              </div>

              <div className={styles.statBox}>
                <span className={styles.statLabel}>พยาบาลวิชาชีพ</span>
                <div className={styles.statValueRow}>
                  <span className={styles.statNumber}>485</span>
                  <span className={styles.statUnit}>คน</span>
                </div>
              </div>

              <div className={styles.statBox}>
                <span className={styles.statLabel}>สหวิชาชีพและสนับสนุน</span>
                <div className={styles.statValueRow}>
                  <span className={styles.statNumber}>667</span>
                  <span className={styles.statUnit}>คน</span>
                </div>
              </div>
            </div>

            <div className={styles.workforceFooter}>
              <span>อัปเดตข้อมูลล่าสุด: พฤศจิกายน 2569</span>
              <button
                type="button"
                onClick={() => setIsOrgModalOpen(true)}
                className={styles.orgStructureLinkBtn}
              >
                <span>โครงสร้างองค์กร</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ 4 Quick Access Cards =============== */}
        {/* ====================================== */}
        <div className={styles.quickCardsGrid}>
          <button
            type="button"
            onClick={() => scrollToSection('recruitment')}
            className={styles.quickCard}
          >
            <div className={styles.quickIconGreen}>
              <UserPlus size={20} />
            </div>
            <div className={styles.quickTextGroup}>
              <span className={styles.quickTitle}>สมัครงานออนไลน์</span>
              <span className={styles.quickSub}>กรอกใบสมัครผ่าน Google Form</span>
            </div>
          </button>

          <button
            type="button"
            onClick={handleOpenExamTab}
            className={styles.quickCard}
          >
            <div className={styles.quickIconAmber}>
              <ClipboardCheck size={20} />
            </div>
            <div className={styles.quickTextGroup}>
              <span className={styles.quickTitle}>รายชื่อผู้มีสิทธิ์สอบ</span>
              <span className={styles.quickSub}>ติดตามประกาศ & ผลสอบ</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('documents')}
            className={styles.quickCard}
          >
            <div className={styles.quickIconBlue}>
              <FileText size={20} />
            </div>
            <div className={styles.quickTextGroup}>
              <span className={styles.quickTitle}>แบบฟอร์ม & เอกสาร</span>
              <span className={styles.quickSub}>ไฟล์ PDF / Word พร้อมใช้งาน</span>
            </div>
          </button>

          <button
            type="button"
            onClick={onSelectInternalDocs}
            className={styles.quickCard}
          >
            <div className={styles.quickIconSlate}>
              <Lock size={20} />
            </div>
            <div className={styles.quickTextGroup}>
              <span className={styles.quickTitle}>สำหรับบุคลากรภายใน</span>
              <span className={styles.quickSub}>ใบลา สวัสดิการ คู่มือ SOP</span>
            </div>
          </button>
        </div>
      </div>

      {/* ====================================== */}
      {/* =========Code ส่วนของ Org Structure Modal =============== */}
      {/* ====================================== */}
      <OrgStructureModal
        isOpen={isOrgModalOpen}
        onClose={() => setIsOrgModalOpen(false)}
      />
    </section>
  );
};