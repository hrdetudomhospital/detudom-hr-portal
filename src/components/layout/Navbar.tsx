// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState } from 'react';
import { ShieldCheck, Menu, X, Building2 } from 'lucide-react';
import styles from './Navbar.module.css';
import { OFFICIAL_LINKS } from '../../data/hrMockData';

interface NavbarProps {
  activeJobsCount: number;
  onOpenHrPortal: () => void;
}

// ======================================
// =========Code ส่วนของ Navbar Component ===============
// ======================================
export const Navbar: React.FC<NavbarProps> = ({
  activeJobsCount,
  onOpenHrPortal,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [logoError, setLogoError] = useState<boolean>(false);

  // ======================================
  // =========Code ส่วนของ Functions & Handlers ===============
  // ======================================
  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <header className={styles.navbarWrapper}>
      <div className={styles.navbarContainer}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Brand & Hospital Logo =============== */}
        {/* ====================================== */}
        <a href="#top" className={styles.brandGroup}>
          <div className={styles.logoFrame}>
            {!logoError ? (
              <img
                src={OFFICIAL_LINKS.LOGO_PATH}
                alt="ตราประจำโรงพยาบาลสมเด็จพระยุพราชเดชอุดม"
                className={styles.logoImage}
                onError={() => setLogoError(true)}
              />
            ) : (
              <Building2 size={24} className={styles.logoFallbackIcon} />
            )}
          </div>
          <div className={styles.brandTextGroup}>
            <span className={styles.brandTitle}>กลุ่มงานทรัพยากรบุคคล</span>
            <span className={styles.brandSubtitle}>
              โรงพยาบาลสมเด็จพระยุพราชเดชอุดม
            </span>
          </div>
        </a>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Desktop Navigation Links =============== */}
        {/* ====================================== */}
        <nav className={styles.desktopNav}>
          <a href="#top" className={styles.navLink}>
            หน้าแรก
          </a>
          <a href="#documents" className={styles.navLink}>
            บริการบุคลากร E-Services
          </a>
          <a href="#recruitment" className={styles.navLinkWithBadge}>
            <span>ประกาศรับสมัครงาน</span>
            <span className={styles.jobCountBadge}>{activeJobsCount}</span>
          </a>
          <a href="#news" className={styles.navLink}>
            ข่าวสารและอบรม
          </a>
          <a href="#documents" className={styles.navLink}>
            ดาวน์โหลดแบบฟอร์ม
          </a>
          <a href="#contact" className={styles.navLink}>
            ติดต่อเรา
          </a>
        </nav>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Right Actions (HR Portal & Mobile Toggle) =============== */}
        {/* ====================================== */}
        <div className={styles.actionGroup}>
          <button
            type="button"
            className={styles.hrPortalButton}
            onClick={onOpenHrPortal}
          >
            <ShieldCheck size={16} />
            <span>HR Portal</span>
          </button>

          <button
            type="button"
            className={styles.mobileMenuButton}
            onClick={handleToggleMobileMenu}
            aria-label="เปิดเมนูนำทาง"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ====================================== */}
      {/* =========Code ส่วนของ Mobile Dropdown Menu =============== */}
      {/* ====================================== */}
      {isMobileMenuOpen && (
        <nav className={styles.mobileNavDrawer}>
          <a
            href="#top"
            className={styles.mobileNavLink}
            onClick={handleCloseMobileMenu}
          >
            หน้าแรก
          </a>
          <a
            href="#documents"
            className={styles.mobileNavLink}
            onClick={handleCloseMobileMenu}
          >
            บริการบุคลากร E-Services
          </a>
          <a
            href="#recruitment"
            className={styles.mobileNavLink}
            onClick={handleCloseMobileMenu}
          >
            <span>ประกาศรับสมัครงาน</span>
            <span className={styles.jobCountBadge}>{activeJobsCount} อัตรา</span>
          </a>
          <a
            href="#news"
            className={styles.mobileNavLink}
            onClick={handleCloseMobileMenu}
          >
            ข่าวสารและอบรม (HRD)
          </a>
          <a
            href="#documents"
            className={styles.mobileNavLink}
            onClick={handleCloseMobileMenu}
          >
            ดาวน์โหลดแบบฟอร์ม
          </a>
          <a
            href="#contact"
            className={styles.mobileNavLink}
            onClick={handleCloseMobileMenu}
          >
            ติดต่อเรา
          </a>
        </nav>
      )}
    </header>
  );
};