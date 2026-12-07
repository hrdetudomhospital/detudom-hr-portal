// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useEffect } from 'react';
import {
  X,
  Calendar,
  MapPin,
  Banknote,
  Users,
  CheckCircle2,
  FileCheck2,
  ClipboardList,
  GraduationCap,
  ExternalLink,
  AlertCircle,
  Building2,
} from 'lucide-react';
import styles from './JobDetailModal.module.css';
import type { RecruitmentPost } from '../../types/hr.types';
import {
  BANK_PAYMENT_INFO,
  OFFICIAL_LINKS,
} from '../../data/hrMockData';

interface JobDetailModalProps {
  post: RecruitmentPost | null;
  isExpired: boolean;
  onClose: () => void;
}

// ======================================
// =========Code ส่วนของ JobDetailModal Component ===============
// ======================================
export const JobDetailModal: React.FC<JobDetailModalProps> = ({
  post,
  isExpired,
  onClose,
}) => {
  // ======================================
  // =========Code ส่วนของ Effects (ล็อกพื้นหลังไม่ให้เลื่อนตาม + ปุ่ม Esc) ===============
  // ======================================
  useEffect(() => {
    if (!post) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [post, onClose]);

  if (!post) return null;

  const isScholarship = post.category === 'scholarship';

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <div
      className={styles.modalBackdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="jobModalTitle"
    >
      <div
        className={styles.modalDialog}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ====================================== */}
        {/* =========Code ส่วนของ Modal Header =============== */}
        {/* ====================================== */}
        <header className={styles.modalHeader}>
          <div className={styles.headerMetaRow}>
            <span
              className={
                isScholarship
                  ? styles.categoryBadgeGold
                  : styles.categoryBadgeEmerald
              }
            >
              {isScholarship
                ? 'ทุนสนับสนุนการศึกษา'
                : 'รับสมัครลูกจ้างชั่วคราว'}
            </span>
            <span className={styles.announcedDateText}>
              ประกาศ ณ วันที่ {post.announcedDate}
            </span>
            {post.isAmended && (
              <span className={styles.amendedTag}>แก้ไขเพิ่มเติม</span>
            )}
          </div>

          <div className={styles.headerTitleRow}>
            <h2 id="jobModalTitle" className={styles.modalTitle}>
              {post.title}
            </h2>
            <button
              type="button"
              className={styles.closeIconBtn}
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
            >
              <X size={20} />
            </button>
          </div>

          <p className={styles.departmentSub}>{post.department}</p>
        </header>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Modal Scrollable Body =============== */}
        {/* ====================================== */}
        <div className={styles.modalBody}>
          {/* สรุปข้อมูลสำคัญ 4 ช่อง */}
          <div className={styles.summaryGrid}>
            <div className={styles.summaryItem}>
              <Users size={18} className={styles.summaryIcon} />
              <div>
                <span className={styles.summaryLabel}>จำนวนที่เปิดรับ</span>
                <p className={styles.summaryValue}>
                  {post.positionsCount} {isScholarship ? 'ทุน' : 'อัตรา'}
                </p>
              </div>
            </div>

            <div className={styles.summaryItem}>
              <Banknote size={18} className={styles.summaryIcon} />
              <div>
                <span className={styles.summaryLabel}>
                  {isScholarship ? 'มูลค่าทุนสนับสนุน' : 'อัตราค่าตอบแทน'}
                </span>
                <p className={styles.summaryValue}>{post.compensation}</p>
              </div>
            </div>

            <div className={styles.summaryItem}>
              <Calendar size={18} className={styles.summaryIcon} />
              <div>
                <span className={styles.summaryLabel}>ระยะเวลารับสมัคร</span>
                <p className={styles.summaryValue}>{post.applicationPeriod}</p>
              </div>
            </div>

            <div className={styles.summaryItem}>
              <Building2 size={18} className={styles.summaryIcon} />
              <div>
                <span className={styles.summaryLabel}>ค่าธรรมเนียมสมัคร</span>
                <p className={styles.summaryValue}>
                  {post.applicationFee === 0
                    ? 'ไม่มีค่าธรรมเนียมสมัคร'
                    : `${post.applicationFee} บาท (ไม่คืนเงินทุกกรณี)`}
                </p>
              </div>
            </div>
          </div>

          {/* หมายเหตุสัญญาหรือข้อผูกพันชดใช้ทุน */}
          {(post.contractNote || post.obligationNote) && (
            <div className={styles.highlightCallout}>
              <AlertCircle size={18} className={styles.calloutIcon} />
              <p className={styles.calloutText}>
                {post.contractNote || post.obligationNote}
              </p>
            </div>
          )}

          {/* คุณสมบัติเฉพาะตำแหน่ง / คุณสมบัติทั่วไป */}
          <section className={styles.detailSection}>
            <h3 className={styles.sectionHeading}>
              <CheckCircle2 size={18} />
              <span>
                {isScholarship
                  ? 'คุณสมบัติทั่วไปและหน่วยกิตขั้นต่ำ'
                  : 'คุณสมบัติเฉพาะสำหรับตำแหน่ง'}
              </span>
            </h3>
            <ul className={styles.bulletList}>
              {post.qualifications.map((item, idx) => (
                <li key={idx} className={styles.bulletItem}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* เกณฑ์ทั้ง 4 รอบ (เฉพาะทุนการศึกษาพยาบาล) */}
          {post.scholarshipRounds && post.scholarshipRounds.length > 0 && (
            <section className={styles.detailSection}>
              <h3 className={styles.sectionHeading}>
                <GraduationCap size={18} />
                <span>เกณฑ์การคัดเลือกแยกตามรอบ TCAS (ทั้ง 4 รอบ)</span>
              </h3>
              <div className={styles.roundsGrid}>
                {post.scholarshipRounds.map((round, idx) => (
                  <div key={idx} className={styles.roundCard}>
                    <span className={styles.roundTitle}>{round.roundName}</span>
                    <p className={styles.roundRequirement}>
                      {round.requirement}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* หลักเกณฑ์และวิธีการประเมิน */}
          <section className={styles.detailSection}>
            <h3 className={styles.sectionHeading}>
              <ClipboardList size={18} />
              <span>หลักเกณฑ์และวิธีการประเมิน</span>
            </h3>
            <ul className={styles.bulletList}>
              {post.evaluationCriteria.map((criterion, idx) => (
                <li key={idx} className={styles.bulletItem}>
                  {criterion}
                </li>
              ))}
            </ul>
          </section>

          {/* กำหนดการคัดเลือก */}
          {post.scholarshipTimeline && post.scholarshipTimeline.length > 0 && (
            <section className={styles.detailSection}>
              <h3 className={styles.sectionHeading}>
                <Calendar size={18} />
                <span>
                  {isScholarship
                    ? 'กำหนดการคัดเลือกและทำสัญญารับทุน'
                    : 'กำหนดการสอบคัดเลือกและประกาศผล'}
                </span>
              </h3>
              <ul className={styles.bulletList}>
                {post.scholarshipTimeline.map((step, idx) => (
                  <li key={idx} className={styles.bulletItem}>
                    {step}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* เอกสารหลักฐานประกอบการสมัคร */}
          {post.requiredDocuments && post.requiredDocuments.length > 0 && (
            <section className={styles.detailSection}>
              <h3 className={styles.sectionHeading}>
                <FileCheck2 size={18} />
                <span>
                  {isScholarship
                    ? `เอกสารหลักฐานประกอบการยื่นคำขอรับทุน (${post.requiredDocuments.length} รายการ)`
                    : `เอกสารหลักฐานประกอบการสมัคร (${post.requiredDocuments.length} รายการ)`}
                </span>
              </h3>
              <ul className={styles.bulletList}>
                {post.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className={styles.bulletItem}>
                    {doc}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* เอกสารหลักฐาน 7 รายการ (เฉพาะทุนการศึกษา) */}
          {post.requiredDocuments && post.requiredDocuments.length > 0 && (
            <section className={styles.detailSection}>
              <h3 className={styles.sectionHeading}>
                <FileCheck2 size={18} />
                <span>เอกสารหลักฐานประกอบการยื่นคำขอรับทุน (7 รายการ)</span>
              </h3>
              <ul className={styles.bulletList}>
                {post.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className={styles.bulletItem}>
                    {doc}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ช่องทางยื่นใบสมัครและการชำระเงิน */}
          <section className={styles.paymentBox}>
            <h3 className={styles.paymentHeading}>
              <MapPin size={18} />
              <span>ช่องทางการสมัครและข้อมูลการชำระค่าธรรมเนียม</span>
            </h3>
            {post.applicationMethod === 'walk_in_only' ? (
              <p className={styles.paymentText}>
                <strong>ยื่นแบบแสดงความประสงค์ฯ ด้วยตนเองเท่านั้น</strong> ณ{' '}
                {BANK_PAYMENT_INFO.walkInLocation} (ไม่ใช้ลิงก์ Google Form
                ของลูกจ้างชั่วคราว)
              </p>
            ) : (
              <div className={styles.paymentDetails}>
                <p className={styles.paymentText}>
                  <strong>1. สมัครออนไลน์:</strong> กรอกใบสมัครผ่าน Google Form
                  และแนบหลักฐานการโอนเงินค่าสมัคร {post.applicationFee} บาท
                </p>
                <p className={styles.paymentText}>
                  <strong>2. บัญชีโอนค่าธรรมเนียม:</strong>{' '}
                  {BANK_PAYMENT_INFO.bankName} เลขที่บัญชี{' '}
                  <span className={styles.accountHighlight}>
                    {BANK_PAYMENT_INFO.accountNumber}
                  </span>{' '}
                  ชื่อบัญชี &ldquo;{BANK_PAYMENT_INFO.accountName}&rdquo;
                </p>
                <p className={styles.paymentText}>
                  <strong>3. ยื่นด้วยตนเอง:</strong>{' '}
                  {BANK_PAYMENT_INFO.walkInLocation}
                </p>
              </div>
            )}
          </section>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Modal Footer Actions =============== */}
        {/* ====================================== */}
        <footer className={styles.modalFooter}>
          <button
            type="button"
            className={styles.secondaryCloseBtn}
            onClick={onClose}
          >
            ปิดหน้าต่าง
          </button>

          {isExpired ? (
            <span className={styles.expiredStatusPill}>
              ปิดรับสมัครแล้ว (หมดเขตตามกำหนดการ)
            </span>
          ) : post.applicationMethod === 'walk_in_only' ? (
            <a
              href="#documents"
              onClick={onClose}
              className={styles.walkInActionBtn}
            >
              <span>ดาวน์โหลดแบบแสดงความประสงค์ฯ (ยื่นด้วยตนเอง)</span>
            </a>
          ) : (
            <a
              href={OFFICIAL_LINKS.GOOGLE_FORM_SHORT}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.applyOnlineBtn}
            >
              <span>สมัครออนไลน์ผ่าน Google Form</span>
              <ExternalLink size={16} />
            </a>
          )}
        </footer>
      </div>
    </div>
  );
};