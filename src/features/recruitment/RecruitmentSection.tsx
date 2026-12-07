// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  GraduationCap,
  ClipboardCheck,
  Archive,
  Search,
  Calendar,
  MapPin,
  Users,
  Banknote,
  FileDown,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Info,
  ExternalLink,
  Building2,
  X,
} from 'lucide-react';
import styles from './RecruitmentSection.module.css';
import type { RecruitmentPost, ExamResultItem } from '../../types/hr.types';
import { INITIAL_EXAM_RESULTS } from '../../services/hrDataService';
import { isPostExpired, formatThaiShortDate } from '../../utils/dateHelper';

export type RecruitmentTabKey =
  | 'all_active'
  | 'temporary_staff'
  | 'scholarship'
  | 'exam_results'
  | 'closed_auto';

interface RecruitmentSectionProps {
  posts: RecruitmentPost[];
  examResults?: ExamResultItem[];
  referenceDateIso: string;
  activeTab: RecruitmentTabKey;
  onChangeTab: (tab: RecruitmentTabKey) => void;
}

// ======================================
// =========Code ส่วนของ RecruitmentSection Component ===============
// ======================================
export const RecruitmentSection: React.FC<RecruitmentSectionProps> = ({
  posts,
  examResults = INITIAL_EXAM_RESULTS,
  referenceDateIso,
  activeTab,
  onChangeTab,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPost, setSelectedPost] = useState<RecruitmentPost | null>(null);

  // ======================================
  // =========Code ส่วนของ Lock Background Scroll เมื่อเปิด Modal ===============
  // ======================================
  useEffect(() => {
    if (!selectedPost) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedPost]);

  // ======================================
  // =========Code ส่วนของ Filtered Lists ===============
  // ======================================
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const activePosts = posts.filter(
    (p) => !isPostExpired(p.deadlineIso, referenceDateIso)
  );
  const closedPosts = posts.filter((p) =>
    isPostExpired(p.deadlineIso, referenceDateIso)
  );

  const visiblePosts = (
    activeTab === 'closed_auto'
      ? closedPosts
      : activeTab === 'temporary_staff'
      ? activePosts.filter((p) => p.category === 'temporary_staff')
      : activeTab === 'scholarship'
      ? activePosts.filter((p) => p.category === 'scholarship')
      : activePosts
  ).filter(
    (p) =>
      !normalizedQuery ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.department.toLowerCase().includes(normalizedQuery)
  );

  const visibleExamResults = examResults.filter(
    (item) =>
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.department.toLowerCase().includes(normalizedQuery)
  );

  // ======================================
  // =========Code ส่วนของ Modal Action Handlers ===============
  // ======================================
  const handleJumpToDocumentsSection = () => {
    setSelectedPost(null);
    const docsEl = document.getElementById('documents');
    if (docsEl) {
      docsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <section id="recruitment" className={styles.recruitmentSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>
              RECRUITMENT & SCHOLARSHIPS
            </span>
            <h2 className={styles.sectionTitle}>
              ประกาศรับสมัครงาน ทุนการศึกษา และรายชื่อผู้มีสิทธิ์สอบ
            </h2>
          </div>

          <div className={styles.searchBox}>
            <Search size={17} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาตำแหน่งงาน, กลุ่มงาน หรือผลสอบ..."
              className={styles.searchInput}
            />
          </div>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Filter Tabs =============== */}
        {/* ====================================== */}
        <div className={styles.tabsRow}>
          <button
            type="button"
            onClick={() => onChangeTab('all_active')}
            className={
              activeTab === 'all_active' ? styles.tabBtnActive : styles.tabBtn
            }
          >
            <Briefcase size={16} />
            <span>เปิดรับทั้งหมด ({activePosts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('temporary_staff')}
            className={
              activeTab === 'temporary_staff'
                ? styles.tabBtnActive
                : styles.tabBtn
            }
          >
            <Users size={16} />
            <span>
              ลูกจ้างชั่วคราว (
              {
                activePosts.filter((p) => p.category === 'temporary_staff')
                  .length
              }
              )
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('scholarship')}
            className={
              activeTab === 'scholarship' ? styles.tabBtnActive : styles.tabBtn
            }
          >
            <GraduationCap size={16} />
            <span>
              ทุนการศึกษา (
              {activePosts.filter((p) => p.category === 'scholarship').length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('exam_results')}
            className={
              activeTab === 'exam_results'
                ? styles.tabBtnExamActive
                : styles.tabBtn
            }
          >
            <ClipboardCheck size={16} />
            <span>รายชื่อผู้มีสิทธิ์สอบ & ผลสอบ ({examResults.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('closed_auto')}
            className={
              activeTab === 'closed_auto' ? styles.tabBtnActive : styles.tabBtn
            }
          >
            <Archive size={16} />
            <span>ปิดรับสมัครแล้ว (Auto) ({closedPosts.length})</span>
          </button>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Exam Results View =============== */}
        {/* ====================================== */}
        {activeTab === 'exam_results' ? (
          <div className={styles.examListGrid}>
            {visibleExamResults.length === 0 ? (
              <div className={styles.emptyStateBox}>
                ไม่พบประกาศรายชื่อผู้มีสิทธิ์สอบที่ตรงกับคำค้นหา
              </div>
            ) : (
              visibleExamResults.map((exam) => (
                <article key={exam.id} className={styles.examCard}>
                  <div className={styles.examCardTop}>
                    <span
                      className={
                        exam.stage === 'final_result'
                          ? styles.badgeFinalResult
                          : styles.badgeEligible
                      }
                    >
                      {exam.stage === 'final_result'
                        ? 'ประกาศผลผู้ผ่านการคัดเลือก'
                        : 'ประกาศรายชื่อผู้มีสิทธิ์สอบ'}
                    </span>
                    <span className={styles.publishedText}>
                      ประกาศเมื่อ {exam.publishedDate}
                    </span>
                  </div>

                  <h3 className={styles.examTitle}>{exam.title}</h3>
                  <p className={styles.departmentSub}>{exam.department}</p>

                  <div className={styles.examMetaBox}>
                    <div className={styles.metaLine}>
                      <Calendar size={15} />
                      <span>{exam.examDateTime}</span>
                    </div>
                    <div className={styles.metaLine}>
                      <MapPin size={15} />
                      <span>{exam.examLocation}</span>
                    </div>
                  </div>

                  {exam.note && (
                    <p className={styles.examNoteText}>หมายเหตุ: {exam.note}</p>
                  )}

                  <div className={styles.examCardFooter}>
                    {exam.pdfUrl ? (
                      <a
                        href={exam.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.downloadPdfBtn}
                      >
                        <FileDown size={16} />
                        <span>ดาวน์โหลดประกาศรายชื่อ (PDF)</span>
                      </a>
                    ) : (
                      <span className={styles.contactHrTag}>
                        <CheckCircle2 size={15} />
                        <span>
                          ติดต่อรายงานตัวที่กลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3
                        </span>
                      </span>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        ) : (
          /* ====================================== */
          /* =========Code ส่วนของ Recruitment Cards Grid =============== */
          /* ====================================== */
          <div className={styles.cardsGrid}>
            {visiblePosts.length === 0 ? (
              <div className={styles.emptyStateBox}>
                ไม่มีรายการประกาศในหมวดหมู่นี้
              </div>
            ) : (
              visiblePosts.map((post) => {
                const expired = isPostExpired(
                  post.deadlineIso,
                  referenceDateIso
                );
                return (
                  <article key={post.id} className={styles.postCard}>
                    <div className={styles.cardTopRow}>
                      <span
                        className={
                          post.category === 'scholarship'
                            ? styles.categoryBadgeGold
                            : styles.categoryBadgeGreen
                        }
                      >
                        {post.category === 'scholarship'
                          ? 'ทุนการศึกษา'
                          : 'ลูกจ้างชั่วคราว'}
                      </span>

                      {post.isAmended && (
                        <span className={styles.amendedBadge}>
                          <AlertTriangle size={13} />
                          <span>แก้ไขเพิ่มเติม</span>
                        </span>
                      )}
                    </div>

                    <h3 className={styles.postTitle}>{post.title}</h3>
                    <p className={styles.departmentSub}>{post.department}</p>

                    <div className={styles.postInfoList}>
                      <div className={styles.metaLine}>
                        <Users size={15} />
                        <span>
                          จำนวน {post.positionsCount}{' '}
                          {post.category === 'scholarship' ? 'ทุน' : 'อัตรา'}
                        </span>
                      </div>
                      <div className={styles.metaLine}>
                        <Banknote size={15} />
                        <span>{post.compensation}</span>
                      </div>
                      <div className={styles.metaLine}>
                        <Calendar size={15} />
                        <span>
                          ปิดรับ: {formatThaiShortDate(post.deadlineIso)}
                        </span>
                      </div>
                    </div>

                    <div className={styles.cardFooterRow}>
                      <span
                        className={
                          expired ? styles.statusClosed : styles.statusOpen
                        }
                      >
                        {expired ? 'ปิดรับสมัครแล้ว' : 'เปิดรับสมัคร'}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedPost(post)}
                        className={styles.detailActionBtn}
                      >
                        ดูรายละเอียด
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* ====================================== */}
      {/* =========Code ส่วนของ Full Rich Post Detail Modal =============== */}
      {/* ====================================== */}
      {selectedPost && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSelectedPost(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={styles.modalBox}
            onClick={(e) => e.stopPropagation()}
          >
            {/* ====================================== */}
            {/* =========Code ส่วนของ Dark Green Modal Header =============== */}
            {/* ====================================== */}
            <div className={styles.modalHeaderDark}>
              <div className={styles.modalHeaderContent}>
                <div className={styles.modalTopMetaRow}>
                  <span className={styles.modalYellowBadge}>
                    {selectedPost.category === 'scholarship'
                      ? 'ทุนสนับสนุนการศึกษา'
                      : 'รับสมัครลูกจ้างชั่วคราว'}
                  </span>
                  <span className={styles.modalAnnouncedDate}>
                    ประกาศ ณ วันที่ {selectedPost.announcedDate}
                  </span>
                </div>

                <h3 className={styles.modalTitleWhite}>{selectedPost.title}</h3>
                <p className={styles.modalDepartmentGold}>
                  {selectedPost.department}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className={styles.modalCloseCircleBtn}
                aria-label="ปิดรายละเอียดประกาศ"
              >
                <X size={18} />
              </button>
            </div>

            {/* ====================================== */}
            {/* =========Code ส่วนของ Scrollable Modal Body =============== */}
            {/* ====================================== */}
            <div className={styles.modalScrollBody}>
              {/* กล่องสรุปข้อมูล 4 ช่อง */}
              <div className={styles.summaryGridFour}>
                <div className={styles.summaryStatCard}>
                  <div className={styles.summaryCardLabel}>
                    <Users size={15} />
                    <span>จำนวนที่เปิดรับ</span>
                  </div>
                  <div className={styles.summaryCardValue}>
                    {selectedPost.positionsCount}{' '}
                    {selectedPost.category === 'scholarship' ? 'ทุน' : 'อัตรา'}
                  </div>
                </div>

                <div className={styles.summaryStatCard}>
                  <div className={styles.summaryCardLabel}>
                    <Banknote size={15} />
                    <span>
                      {selectedPost.category === 'scholarship'
                        ? 'มูลค่าทุนการศึกษา'
                        : 'อัตราค่าตอบแทน'}
                    </span>
                  </div>
                  <div className={styles.summaryCardValue}>
                    {selectedPost.compensation}
                  </div>
                </div>

                <div className={styles.summaryStatCard}>
                  <div className={styles.summaryCardLabel}>
                    <Calendar size={15} />
                    <span>ระยะเวลารับสมัคร</span>
                  </div>
                  <div className={styles.summaryCardValue}>
                    {selectedPost.applicationPeriod}
                  </div>
                </div>

                <div className={styles.summaryStatCard}>
                  <div className={styles.summaryCardLabel}>
                    <Building2 size={15} />
                    <span>ค่าธรรมเนียมสมัคร</span>
                  </div>
                  <div className={styles.summaryCardValue}>
                    {selectedPost.applicationFee === 0
                      ? 'ไม่มีค่าธรรมเนียม (ฟรี)'
                      : `${selectedPost.applicationFee} บาท (ไม่คืนเงินทุกกรณี)`}
                  </div>
                </div>
              </div>

              {/* แถบหมายเหตุสัญญาจ้าง / ข้อผูกพันชดใช้ทุน */}
              {(selectedPost.contractNote || selectedPost.obligationNote) && (
                <div className={styles.warningNoteBanner}>
                  <AlertCircle size={18} />
                  <span>
                    {selectedPost.contractNote || selectedPost.obligationNote}
                  </span>
                </div>
              )}

              {/* เกณฑ์แยกตามรอบ TCAS (เฉพาะทุนการศึกษา) */}
              {selectedPost.scholarshipRounds &&
                selectedPost.scholarshipRounds.length > 0 && (
                  <div className={styles.modalSectionBlock}>
                    <h4 className={styles.modalSectionHeader}>
                      <GraduationCap size={18} />
                      <span>เกณฑ์การคัดเลือกแยกตามรอบรับสมัคร (TCAS)</span>
                    </h4>
                    <div className={styles.tcasRoundsGrid}>
                      {selectedPost.scholarshipRounds.map((round, idx) => (
                        <div key={idx} className={styles.tcasRoundCard}>
                          <strong className={styles.tcasRoundTitle}>
                            {round.roundName}
                          </strong>
                          <p className={styles.tcasRoundDesc}>
                            {round.requirement}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* คุณสมบัติเฉพาะสำหรับตำแหน่ง */}
              <div className={styles.modalSectionBlock}>
                <h4 className={styles.modalSectionHeader}>
                  <CheckCircle2 size={18} />
                  <span>
                    {selectedPost.category === 'scholarship'
                      ? 'คุณสมบัติทั่วไปของผู้ขอรับทุน'
                      : 'คุณสมบัติเฉพาะสำหรับตำแหน่ง'}
                  </span>
                </h4>
                <ul className={styles.modalBulletList}>
                  {selectedPost.qualifications.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* หลักเกณฑ์และวิธีการประเมิน */}
              <div className={styles.modalSectionBlock}>
                <h4 className={styles.modalSectionHeader}>
                  <ClipboardList size={18} />
                  <span>หลักเกณฑ์และวิธีการประเมิน</span>
                </h4>
                <ul className={styles.modalBulletList}>
                  {selectedPost.evaluationCriteria.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* กำหนดการคัดเลือกและรายงานตัว */}
              {selectedPost.scholarshipTimeline &&
                selectedPost.scholarshipTimeline.length > 0 && (
                  <div className={styles.modalSectionBlock}>
                    <h4 className={styles.modalSectionHeader}>
                      <Calendar size={18} />
                      <span>กำหนดการคัดเลือกและรายงานตัว</span>
                    </h4>
                    <ul className={styles.modalBulletList}>
                      {selectedPost.scholarshipTimeline.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* เอกสารหลักฐานประกอบการสมัคร */}
              {selectedPost.requiredDocuments &&
                selectedPost.requiredDocuments.length > 0 && (
                  <div className={styles.modalSectionBlock}>
                    <h4 className={styles.modalSectionHeader}>
                      <FileCheck2 size={18} />
                      <span>
                        เอกสารหลักฐานประกอบการสมัคร (
                        {selectedPost.requiredDocuments.length} รายการ)
                      </span>
                    </h4>
                    <ul className={styles.modalBulletList}>
                      {selectedPost.requiredDocuments.map((docItem, idx) => (
                        <li key={idx}>{docItem}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* กล่องสีฟ้า: ช่องทางการสมัครและข้อมูลการชำระค่าธรรมเนียม */}
              <div className={styles.infoBlueCallout}>
                <div className={styles.infoBlueTitleRow}>
                  <Info size={17} />
                  <span>ช่องทางการสมัครและข้อมูลการชำระค่าธรรมเนียม</span>
                </div>
                <p className={styles.infoBlueDesc}>
                  {selectedPost.applicationMethod === 'walk_in_only'
                    ? 'ยื่นแบบแสดงความประสงค์ฯ ด้วยตนเองเท่านั้น ณ กลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3 โรงพยาบาลสมเด็จพระยุพราชเดชอุดม (ไม่ใช้ลิงก์ Google Form ของลูกจ้างชั่วคราว)'
                    : 'สมัครออนไลน์ผ่าน Google Form หรือยื่นใบสมัครด้วยตนเอง ณ กลุ่มงานทรัพยากรบุคคล อาคาร 5 ชั้น 3 โรงพยาบาลสมเด็จพระยุพราชเดชอุดม (ในวันและเวลาราชการ 08.30 – 16.30 น.)'}
                </p>
              </div>
            </div>

            {/* ====================================== */}
            {/* =========Code ส่วนของ Sticky Modal Footer =============== */}
            {/* ====================================== */}
            <div className={styles.stickyModalFooter}>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className={styles.footerCloseBtn}
              >
                ปิดหน้าต่าง
              </button>

              {selectedPost.applicationMethod === 'walk_in_only' ||
              selectedPost.category === 'scholarship' ? (
                <button
                  type="button"
                  onClick={handleJumpToDocumentsSection}
                  className={styles.footerYellowActionBtn}
                >
                  <span>ดาวน์โหลดแบบแสดงความประสงค์ฯ (ยื่นด้วยตนเอง)</span>
                </button>
              ) : (
                <a
                  href="https://forms.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerGreenActionBtn}
                >
                  <span>สมัครออนไลน์ผ่าน Google Form</span>
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};