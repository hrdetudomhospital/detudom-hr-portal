// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useEffect } from 'react';
import {
  X,
  Building2,
  Users,
  ShieldCheck,
  Award,
  HeartHandshake,
  FileSpreadsheet,
} from 'lucide-react';
import styles from './OrgStructureModal.module.css';

interface OrgStructureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ======================================
// =========Code ส่วนของ OrgStructureModal Component ===============
// ======================================
export const OrgStructureModal: React.FC<OrgStructureModalProps> = ({
  isOpen,
  onClose,
}) => {
  // ======================================
  // =========Code ส่วนของ Lock Background Scroll เมื่อเปิด Modal ===============
  // ======================================
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <div
      className={styles.modalBackdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="org-modal-title"
    >
      <div
        className={styles.modalContainer}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ====================================== */}
        {/* =========Code ส่วนของ Modal Header =============== */}
        {/* ====================================== */}
        <div className={styles.modalHeader}>
          <div className={styles.headerTitleGroup}>
            <div className={styles.headerIconBox}>
              <Building2 size={22} />
            </div>
            <div>
              <h2 id="org-modal-title" className={styles.modalTitle}>
                โครงสร้างการบริหารและอัตรากำลังบุคลากร ปี 2569
              </h2>
              <p className={styles.modalSubtitle}>
                กลุ่มงานทรัพยากรบุคคล กลุ่มภารกิจด้านอำนวยการ โรงพยาบาลสมเด็จพระยุพราชเดชอุดม
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={styles.closeButton}
            aria-label="ปิดหน้าต่างโครงสร้างองค์กร"
          >
            <X size={20} />
          </button>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Org Hierarchy Tree =============== */}
        {/* ====================================== */}
        <div className={styles.modalBody}>
          <div className={styles.topDirectorCard}>
            <span className={styles.levelBadge}>ระดับบริหารสูงสุด</span>
            <h3 className={styles.nodeTitle}>
              ผู้อำนวยการโรงพยาบาลสมเด็จพระยุพราชเดชอุดม
            </h3>
            <p className={styles.nodeDesc}>
              กำกับดูแล 4 กลุ่มภารกิจหลัก (ด้านอำนวยการ • ด้านบริการปฐมภูมิและองค์รวม • ด้านการพยาบาล • ด้านพัฒนาระบบบริการและสนับสนุนบริการสุขภาพ)
            </p>
          </div>

          <div className={styles.connectorLine} />

          <div className={styles.hrDivisionCard}>
            <span className={styles.levelBadgeGreen}>กลุ่มภารกิจด้านอำนวยการ</span>
            <h3 className={styles.nodeTitle}>
              กลุ่มงานทรัพยากรบุคคล (อาคาร 5 ชั้น 3)
            </h3>
            <p className={styles.nodeDesc}>
              ศูนย์กลางบริหารจัดการกำลังคน 1,248 อัตรา ครอบคลุมข้าราชการ พนักงานราชการ พนักงานกระทรวงสาธารณสุข (พกส.) และลูกจ้างชั่วคราว
            </p>
          </div>

          {/* ====================================== */}
          {/* =========Code ส่วนของ 4 Sub-Units Grid =============== */}
          {/* ====================================== */}
          <div className={styles.subUnitsGrid}>
            <div className={styles.unitCard}>
              <div className={styles.unitIconBox}>
                <Users size={18} />
              </div>
              <h4 className={styles.unitTitle}>1. งานสรรหาและบรรจุแต่งตั้ง</h4>
              <p className={styles.unitText}>
                ดำเนินการรับสมัครสอบคัดเลือก บรรจุแต่งตั้งข้าราชการ พกส. ลูกจ้างชั่วคราว และการขอรับทุนการศึกษาพยาบาล/สหวิชาชีพ
              </p>
            </div>

            <div className={styles.unitCard}>
              <div className={styles.unitIconBox}>
                <FileSpreadsheet size={18} />
              </div>
              <h4 className={styles.unitTitle}>2. งานทะเบียนประวัติและอัตรากำลัง</h4>
              <p className={styles.unitText}>
                จัดทำฐานข้อมูลบุคลากร (HROPS / JHCIS) ควบคุมกรอบอัตรากำลัง 1,248 คน การเลื่อนเงินเดือน และออกหนังสือรับรอง
              </p>
            </div>

            <div className={styles.unitCard}>
              <div className={styles.unitIconBox}>
                <Award size={18} />
              </div>
              <h4 className={styles.unitTitle}>3. งานพัฒนาทรัพยากรบุคคล (HRD)</h4>
              <p className={styles.unitText}>
                จัดอบรมปฐมนิเทศบุคลากรใหม่ พัฒนาสมรรถนะรายบุคคล (IDP) และส่งเสริมวัฒนธรรมองค์กร Smart Hospital & โรงพยาบาลคุณธรรม
              </p>
            </div>

            <div className={styles.unitCard}>
              <div className={styles.unitIconBox}>
                <HeartHandshake size={18} />
              </div>
              <h4 className={styles.unitTitle}>4. งานสวัสดิการและวินัยบุคลากร</h4>
              <p className={styles.unitText}>
                ดูแลสิทธิสวัสดิการค่ารักษาพยาบาล การลาทุกประเภท เครื่องราชอิสริยาภรณ์ กองทุนสำรองเลี้ยงชีพ และเสริมสร้างความผาสุกบุคลากร
              </p>
            </div>
          </div>

          <div className={styles.footerSummaryNote}>
            <ShieldCheck size={18} />
            <span>
              ข้อมูลกำลังคนรวม 1,248 คน: แพทย์และทันตแพทย์ 96 คน • พยาบาลวิชาชีพ 485 คน • สหวิชาชีพและสายสนับสนุน 667 คน
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};