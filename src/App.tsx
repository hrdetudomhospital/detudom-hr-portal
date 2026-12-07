// ======================================
// =========Code ส่วนของ Import & Components ===============
// ======================================
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { FooterSection } from './components/layout/FooterSection';
import { HeroSection } from './features/hero/HeroSection';
import { ShowcaseSection } from './features/hero/ShowcaseSection';
import { EServicesSection } from './features/eservices/EServicesSection';
import {
  RecruitmentSection,
  type RecruitmentTabKey,
} from './features/recruitment/RecruitmentSection';
import { NewsTrainingSection } from './features/news/NewsTrainingSection';
import { DocumentsSection } from './features/documents/DocumentsSection';
import { AboutHospitalSection } from './features/about/AboutHospitalSection';
import { HrAdminPage } from './features/hr-portal/HrAdminPage';
import { AdminLoginGate } from './features/hr-portal/AdminLoginGate';
import {
  INITIAL_RECRUITMENT_POSTS,
  HR_DOCUMENTS,
  INITIAL_AUDIT_LOGS,
} from './data/hrMockData';
import {
  fetchRecruitmentPosts,
  fetchHrDocuments,
  fetchAuditLogs,
  fetchHrNews,
  fetchExamResults,
  fetchShowcaseItems,
  INITIAL_HR_NEWS,
  INITIAL_EXAM_RESULTS,
  INITIAL_SHOWCASE_ITEMS,
} from './services/hrDataService';
import { isPostExpired } from './utils/dateHelper';
import type { DocumentAudience } from './types/hr.types';

// ======================================
// =========Code ส่วนของ Main App Component ===============
// ======================================
const App: React.FC = () => {
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [adminActorEmail, setAdminActorEmail] = useState<string | null>(null);
  const [posts, setPosts] = useState(INITIAL_RECRUITMENT_POSTS);
  const [documents, setDocuments] = useState(HR_DOCUMENTS);
  const [newsList, setNewsList] = useState(INITIAL_HR_NEWS);
  const [examResults, setExamResults] = useState(INITIAL_EXAM_RESULTS);
  const [showcaseItems, setShowcaseItems] = useState(INITIAL_SHOWCASE_ITEMS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [referenceDateIso, setReferenceDateIso] = useState<string>('2026-11-17');
  const [recruitmentTab, setRecruitmentTab] =
    useState<RecruitmentTabKey>('all_active');
  const [docAudience, setDocAudience] = useState<DocumentAudience>('public');

  // ======================================
  // =========Code ส่วนของ Effects (โหลดข้อมูลเริ่มต้นจาก Supabase/LocalStorage) ===============
  // ======================================
  useEffect(() => {
    const loadAllData = async () => {
      const [
        loadedPosts,
        loadedDocs,
        loadedLogs,
        loadedNews,
        loadedExams,
        loadedShowcase,
      ] = await Promise.all([
        fetchRecruitmentPosts(),
        fetchHrDocuments(),
        fetchAuditLogs(),
        fetchHrNews(),
        fetchExamResults(),
        fetchShowcaseItems(),
      ]);
      setPosts(loadedPosts);
      setDocuments(loadedDocs);
      setAuditLogs(loadedLogs);
      setNewsList(loadedNews);
      setExamResults(loadedExams);
      setShowcaseItems(loadedShowcase);
    };
    void loadAllData();
  }, []);

  // ======================================
  // =========Code ส่วนของ Computed Metrics & Navigation Handlers ===============
  // ======================================
  const activeTempStaffCount = posts
    .filter(
      (item) =>
        item.category === 'temporary_staff' &&
        !isPostExpired(item.deadlineIso, referenceDateIso)
    )
    .reduce((sum, item) => sum + item.positionsCount, 0);

  const scholarshipCount = posts
    .filter(
      (item) =>
        item.category === 'scholarship' &&
        !isPostExpired(item.deadlineIso, referenceDateIso)
    )
    .reduce((sum, item) => sum + item.positionsCount, 0);

  const handleJumpToInternalDocs = () => {
    setDocAudience('internal');
    const docsElement = document.getElementById('documents');
    if (docsElement) {
      docsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  if (isAdminView) {
    if (!adminActorEmail) {
      return (
        <AdminLoginGate
          onAuthenticated={(email) => setAdminActorEmail(email)}
          onCancel={() => setIsAdminView(false)}
        />
      );
    }

    return (
      <HrAdminPage
        posts={posts}
        documents={documents}
        newsList={newsList}
        examResults={examResults}
        showcaseItems={showcaseItems}
        auditLogs={auditLogs}
        referenceDateIso={referenceDateIso}
        onChangeReferenceDate={setReferenceDateIso}
        onUpdatePosts={setPosts}
        onUpdateDocuments={setDocuments}
        onUpdateNews={setNewsList}
        onUpdateExamResults={setExamResults}
        onUpdateShowcaseItems={setShowcaseItems}
        onUpdateAuditLogs={setAuditLogs}
        onBackToSite={() => setIsAdminView(false)}
      />
    );
  }

  return (
    <div>
      <Navbar
        activeJobsCount={activeTempStaffCount}
        onOpenHrPortal={() => setIsAdminView(true)}
      />

      <main>
        <HeroSection
          activeJobsCount={activeTempStaffCount}
          scholarshipCount={scholarshipCount}
          onSelectExamListTab={() => setRecruitmentTab('exam_results')}
          onSelectInternalDocs={handleJumpToInternalDocs}
        />

        <ShowcaseSection items={showcaseItems} />

        <EServicesSection />

        <RecruitmentSection
          posts={posts}
          examResults={examResults}
          referenceDateIso={referenceDateIso}
          activeTab={recruitmentTab}
          onChangeTab={setRecruitmentTab}
        />

        <NewsTrainingSection newsList={newsList} />

        <DocumentsSection
          documents={documents}
          activeAudience={docAudience}
          onChangeAudience={setDocAudience}
        />

        <AboutHospitalSection />
      </main>

      <FooterSection onOpenHrPortal={() => setIsAdminView(true)} />
    </div>
  );
};

export default App;