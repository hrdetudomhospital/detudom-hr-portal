// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Award,
  Building2,
} from 'lucide-react';
import styles from './ShowcaseSection.module.css';
import type { ShowcaseItem } from '../../types/hr.types';
import { INITIAL_SHOWCASE_ITEMS } from '../../services/hrDataService';

interface ShowcaseSectionProps {
  items?: ShowcaseItem[];
}

// ======================================
// =========Code ส่วนของ ShowcaseSection Component ===============
// ======================================
export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  items = INITIAL_SHOWCASE_ITEMS,
}) => {
  const activities = items.filter((item) => item.kind === 'activity');
  const executives = items.filter((item) => item.kind === 'executive');

  const [activityIndex, setActivityIndex] = useState<number>(0);

  const safeActivityIndex =
    activities.length > 0 ? activityIndex % activities.length : 0;
  const currentActivity = activities[safeActivityIndex];
  const primaryExecutive = executives[0];

  // ======================================
  // =========Code ส่วนของ Slide Handlers ===============
  // ======================================
  const handlePrevActivity = () => {
    if (activities.length <= 1) return;
    setActivityIndex((prev) =>
      prev === 0 ? activities.length - 1 : prev - 1
    );
  };

  const handleNextActivity = () => {
    if (activities.length <= 1) return;
    setActivityIndex((prev) => (prev + 1) % activities.length);
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <section className={styles.showcaseSection}>
      <div className={styles.showcaseContainer}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Left Card: Hospital Activities Gallery =============== */}
        {/* ====================================== */}
        <div className={styles.activityCard}>
          <div className={styles.cardHeaderRow}>
            <div>
              <h2 className={styles.cardHeading}>
                ภาพกิจกรรมและบริการโรงพยาบาลสมเด็จพระยุพราชเดชอุดม
              </h2>
              <p className={styles.cardSubheading}>
                {currentActivity?.subtitle ||
                  'คลินิกและบริการทางการแพทย์ • Smart Hospital • พัฒนาคุณภาพอย่างต่อเนื่อง'}
              </p>
            </div>

            <div className={styles.slideControlsGroup}>
              <span className={styles.slideCounterPill}>
                ภาพที่ {activities.length > 0 ? safeActivityIndex + 1 : 0} /{' '}
                {activities.length}
              </span>
              {activities.length > 1 && (
                <div className={styles.navArrows}>
                  <button
                    type="button"
                    onClick={handlePrevActivity}
                    className={styles.arrowBtn}
                    aria-label="ภาพก่อนหน้า"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextActivity}
                    className={styles.arrowBtn}
                    aria-label="ภาพถัดไป"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className={styles.activityMediaFrame}>
            {currentActivity?.imageUrl ? (
              <img
                src={currentActivity.imageUrl}
                alt={currentActivity.title}
                className={styles.activityImage}
              />
            ) : (
              <div className={styles.placeholderBox}>
                <ImageIcon size={36} />
                <span>
                  {currentActivity?.title ||
                    'ยังไม่มีภาพกิจกรรม (สามารถอัปโหลดได้ในหน้า HR Portal)'}
                </span>
              </div>
            )}

            {currentActivity?.imageUrl && (
              <div className={styles.mediaCaptionBar}>
                <span>{currentActivity.title}</span>
              </div>
            )}
          </div>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Right Card: Hospital Executives =============== */}
        {/* ====================================== */}
        <div className={styles.executiveCard}>
          <div className={styles.cardHeaderRow}>
            <h2 className={styles.cardHeading}>ผู้บริหารโรงพยาบาล</h2>
            <span className={styles.hospitalTagPill}>
              <Building2 size={14} />
              <span>รพร.เดชอุดม</span>
            </span>
          </div>

          <div className={styles.executiveContent}>
            <div className={styles.executivePortraitBox}>
              {primaryExecutive?.imageUrl ? (
                <img
                  src={primaryExecutive.imageUrl}
                  alt={primaryExecutive.title}
                  className={styles.executiveImage}
                />
              ) : (
                <div className={styles.executivePlaceholder}>
                  <Award size={38} />
                  <span>อัปโหลดรูปผู้บริหารได้ใน HR Portal</span>
                </div>
              )}
            </div>

            <div className={styles.executiveInfo}>
              <h3 className={styles.executiveName}>
                {primaryExecutive?.title ||
                  'ผู้อำนวยการโรงพยาบาลสมเด็จพระยุพราชเดชอุดม'}
              </h3>
              <p className={styles.executiveRole}>
                {primaryExecutive?.subtitle ||
                  'คณะผู้บริหารโรงพยาบาลสมเด็จพระยุพราชเดชอุดม จังหวัดอุบลราชธานี'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};