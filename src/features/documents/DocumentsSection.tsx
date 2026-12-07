// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState, useMemo } from 'react';
import {
  FileText,
  FileSpreadsheet,
  Lock,
  Unlock,
  Search,
  Download,
  ShieldCheck,
  Users,
  Building2,
  Calendar,
} from 'lucide-react';
import styles from './DocumentsSection.module.css';
import type { HrDocumentItem, DocumentAudience } from '../../types/hr.types';

interface DocumentsSectionProps {
  documents: HrDocumentItem[];
  activeAudience: DocumentAudience;
  onChangeAudience: (audience: DocumentAudience) => void;
}

// ======================================
// =========Code ส่วนของ Constants ===============
// ======================================
const STAFF_ACCESS_PIN = '1234';

// ======================================
// =========Code ส่วนของ DocumentsSection Component ===============
// ======================================
export const DocumentsSection: React.FC<DocumentsSectionProps> = ({
  documents,
  activeAudience,
  onChangeAudience,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isStaffUnlocked, setIsStaffUnlocked] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');

  // ======================================
  // =========Code ส่วนของ Computed Data & Filters ===============
  // ======================================
  const publicCount = useMemo(
    () => documents.filter((doc) => doc.audience === 'public').length,
    [documents]
  );

  const internalCount = useMemo(
    () => documents.filter((doc) => doc.audience === 'internal').length,
    [documents]
  );

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesAudience = doc.audience === activeAudience;
      const matchesKeyword = doc.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchesAudience && matchesKeyword;
    });
  }, [documents, activeAudience, searchQuery]);

  // ======================================
  // =========Code ส่วนของ Event Handlers ===============
  // ======================================
  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === STAFF_ACCESS_PIN) {
      setIsStaffUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('รหัส PIN ไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง (รหัสทดสอบ: 1234)');
    }
  };

  const handleLockStaffDocs = () => {
    setIsStaffUnlocked(false);
    setPinInput('');
    setPinError('');
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <section id="documents" className={styles.sectionWrapper}>
      <div className={styles.container}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Section Header =============== */}
        {/* ====================================== */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>
            <FileText size={15} />
            <span>คลังเอกสารและแบบฟอร์มราชการ</span>
          </span>
          <h2 className={styles.sectionTitle}>
            ดาวน์โหลดแบบฟอร์มกลุ่มงานทรัพยากรบุคคล
          </h2>
          <p className={styles.sectionSubtitle}>
            รองรับไฟล์ต้นฉบับทั้งรูปแบบ PDF สำหรับพิมพ์ยื่นเอกสาร และไฟล์ Word
            (.docx) สำหรับแก้ไขข้อมูล
          </p>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Audience Tabs & Search Bar =============== */}
        {/* ====================================== */}
        <div className={styles.controlsBar}>
          <div className={styles.tabsGroup}>
            <button
              type="button"
              className={
                activeAudience === 'public'
                  ? styles.tabBtnActive
                  : styles.tabBtn
              }
              onClick={() => onChangeAudience('public')}
            >
              <Users size={17} />
              <span>บุคคลภายนอก ({publicCount})</span>
            </button>

            <button
              type="button"
              className={
                activeAudience === 'internal'
                  ? styles.tabBtnActive
                  : styles.tabBtn
              }
              onClick={() => onChangeAudience('internal')}
            >
              {isStaffUnlocked ? <Unlock size={17} /> : <Lock size={17} />}
              <span>บุคลากรภายใน ({internalCount})</span>
            </button>
          </div>

          <div className={styles.searchBox}>
            <Search size={17} className={styles.searchIcon} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อแบบฟอร์ม เช่น ใบสมัคร, ใบลา, ขอหนังสือรับรอง..."
              className={styles.searchInput}
            />
          </div>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Staff PIN Gate (เฉพาะแท็บบุคลากรภายใน) =============== */}
        {/* ====================================== */}
        {activeAudience === 'internal' && !isStaffUnlocked ? (
          <div className={styles.pinGateCard}>
            <div className={styles.pinIconCircle}>
              <ShieldCheck size={32} />
            </div>
            <h3 className={styles.pinGateTitle}>
              พื้นที่เอกสารสำหรับบุคลากรภายในโรงพยาบาลสมเด็จพระยุพราชเดชอุดม
            </h3>
            <p className={styles.pinGateDesc}>
              กรุณากรอกรหัสผ่านเจ้าหน้าที่ (Staff PIN 4 หลัก)
              เพื่อเข้าถึงแบบฟอร์มการลา เบิกสวัสดิการ และเอกสารภายใน
            </p>

            <form onSubmit={handleUnlockSubmit} className={styles.pinForm}>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="กรอกรหัส PIN (1234)"
                className={styles.pinInput}
                aria-label="รหัสผ่าน Staff PIN"
              />
              <button type="submit" className={styles.pinSubmitBtn}>
                <Unlock size={16} />
                <span>ปลดล็อกเอกสาร</span>
              </button>
            </form>

            {pinError && <p className={styles.pinErrorText}>{pinError}</p>}
          </div>
        ) : (
          <>
            {/* แถบแจ้งสถานะเมื่อปลดล็อกบุคลากรภายในแล้ว */}
            {activeAudience === 'internal' && isStaffUnlocked && (
              <div className={styles.unlockedBanner}>
                <div className={styles.unlockedInfo}>
                  <Building2 size={18} />
                  <span>
                    ยืนยันสิทธิ์บุคลากรภายในเรียบร้อยแล้ว —
                    สามารถดาวน์โหลดแบบฟอร์มภายในได้ทุกรายการ
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLockStaffDocs}
                  className={styles.relockBtn}
                >
                  <Lock size={14} />
                  <span>ล็อกหน้าจออีกครั้ง</span>
                </button>
              </div>
            )}

            {/* ====================================== */}
            {/* =========Code ส่วนของ Document Cards Grid =============== */}
            {/* ====================================== */}
            {filteredDocuments.length === 0 ? (
              <div className={styles.emptyStateBox}>
                <FileText size={36} />
                <p>ไม่พบเอกสารที่ตรงกับคำค้นหาในหมวดหมู่นี้</p>
              </div>
            ) : (
              <div className={styles.docsGrid}>
                {filteredDocuments.map((doc) => (
                  <article key={doc.id} className={styles.docCard}>
                    <div className={styles.docCardTop}>
                      <span
                        className={
                          doc.audience === 'public'
                            ? styles.badgePublic
                            : styles.badgeInternal
                        }
                      >
                        {doc.audience === 'public'
                          ? 'สำหรับบุคคลภายนอก'
                          : 'เฉพาะบุคลากรภายใน'}
                      </span>

                      <span className={styles.updatedDate}>
                        <Calendar size={13} />
                        <span>อัปเดต {doc.updatedAt}</span>
                      </span>
                    </div>

                    <h3 className={styles.docTitle}>{doc.title}</h3>

                    <div className={styles.downloadActions}>
                      <a
                        href={doc.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.pdfBtn}
                      >
                        <Download size={15} />
                        <span>ดาวน์โหลด PDF</span>
                      </a>

                      {doc.wordUrl && (
                        <a
                          href={doc.wordUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.wordBtn}
                        >
                          <FileSpreadsheet size={15} />
                          <span>ไฟล์ Word (.docx)</span>
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};