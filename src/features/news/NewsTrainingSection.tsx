// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState, useMemo } from 'react';
import {
  Newspaper,
  Calendar,
  MapPin,
  FileDown,
  ChevronRight,
  X,
} from 'lucide-react';
import styles from './NewsTrainingSection.module.css';
import type { HrNewsItem, NewsCategory } from '../../types/hr.types';

interface NewsTrainingSectionProps {
  newsList: HrNewsItem[];
}

type NewsFilterTab = 'all' | NewsCategory;

// ======================================
// =========Code ส่วนของ Category Label Helper ===============
// ======================================
const getCategoryBadgeLabel = (category: NewsCategory): string => {
  switch (category) {
    case 'training':
      return 'อบรมและพัฒนาบุคลากร';
    case 'circular':
      return 'หนังสือเวียน / คำสั่ง';
    default:
      return 'ข่าวประชาสัมพันธ์ HR';
  }
};

// ======================================
// =========Code ส่วนของ NewsTrainingSection Component ===============
// ======================================
export const NewsTrainingSection: React.FC<NewsTrainingSectionProps> = ({
  newsList,
}) => {
  const [activeFilter, setActiveFilter] = useState<NewsFilterTab>('all');
  const [selectedNews, setSelectedNews] = useState<HrNewsItem | null>(null);

  // ======================================
  // =========Code ส่วนของ Filtered News List ===============
  // ======================================
  const filteredNews = useMemo(() => {
    if (activeFilter === 'all') return newsList;
    return newsList.filter((item) => item.category === activeFilter);
  }, [newsList, activeFilter]);

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <section id="news" className={styles.sectionWrapper}>
      <div className={styles.container}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Section Header & Filter Tabs =============== */}
        {/* ====================================== */}
        <div className={styles.headerRow}>
          <div>
            <span className={styles.sectionBadge}>
              <Newspaper size={15} />
              <span>ข่าวสารและโครงการฝึกอบรม</span>
            </span>
            <h2 className={styles.sectionTitle}>
              ประชาสัมพันธ์ หนังสือเวียน และพัฒนาบุคลากร
            </h2>
          </div>

          <div className={styles.filterGroup}>
            <button
              type="button"
              className={
                activeFilter === 'all' ? styles.filterBtnActive : styles.filterBtn
              }
              onClick={() => setActiveFilter('all')}
            >
              ทั้งหมด ({newsList.length})
            </button>
            <button
              type="button"
              className={
                activeFilter === 'training'
                  ? styles.filterBtnActive
                  : styles.filterBtn
              }
              onClick={() => setActiveFilter('training')}
            >
              อบรม/สัมมนา
            </button>
            <button
              type="button"
              className={
                activeFilter === 'circular'
                  ? styles.filterBtnActive
                  : styles.filterBtn
              }
              onClick={() => setActiveFilter('circular')}
            >
              หนังสือเวียน
            </button>
            <button
              type="button"
              className={
                activeFilter === 'news' ? styles.filterBtnActive : styles.filterBtn
              }
              onClick={() => setActiveFilter('news')}
            >
              ข่าวทั่วไป
            </button>
          </div>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ News Cards Grid =============== */}
        {/* ====================================== */}
        <div className={styles.newsGrid}>
          {filteredNews.map((item) => (
            <article key={item.id} className={styles.newsCard}>
              <div className={styles.newsTopMeta}>
                <span
                  className={
                    item.category === 'training'
                      ? styles.badgeTraining
                      : item.category === 'circular'
                      ? styles.badgeCircular
                      : styles.badgeNews
                  }
                >
                  {getCategoryBadgeLabel(item.category)}
                </span>

                <span className={styles.dateText}>
                  <Calendar size={13} />
                  <span>{item.publishedDate}</span>
                </span>
              </div>

              <h3 className={styles.newsTitle}>{item.title}</h3>
              <p className={styles.newsSummary}>{item.summary}</p>

              {item.eventLocation && (
                <div className={styles.locationLine}>
                  <MapPin size={14} />
                  <span>{item.eventLocation}</span>
                </div>
              )}

              <div className={styles.cardFooterRow}>
                <button
                  type="button"
                  onClick={() => setSelectedNews(item)}
                  className={styles.readMoreBtn}
                >
                  <span>อ่านรายละเอียดทั้งหมด</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* ====================================== */}
      {/* =========Code ส่วนของ News Detail Modal =============== */}
      {/* ====================================== */}
      {selectedNews && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSelectedNews(null)}
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalTop}>
              <span className={styles.badgeTraining}>
                {getCategoryBadgeLabel(selectedNews.category)}
              </span>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className={styles.closeModalBtn}
                aria-label="ปิดหน้าต่างข่าว"
              >
                <X size={18} />
              </button>
            </div>

            <h3 className={styles.modalNewsTitle}>{selectedNews.title}</h3>

            <div className={styles.modalMetaRow}>
              <span>
                <Calendar size={14} /> เผยแพร่เมื่อ {selectedNews.publishedDate}
              </span>
              {selectedNews.eventLocation && (
                <span>
                  <MapPin size={14} /> {selectedNews.eventLocation}
                </span>
              )}
            </div>

            <p className={styles.modalFullText}>{selectedNews.content}</p>

            <div className={styles.modalBottomActions}>
              {selectedNews.attachmentUrl && (
                <a
                  href={selectedNews.attachmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.downloadAttachBtn}
                >
                  <FileDown size={16} />
                  <span>ดาวน์โหลดเอกสารแนบ (PDF)</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className={styles.closeTextBtn}
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};