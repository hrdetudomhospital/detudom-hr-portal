// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  ExternalLink,
  Shield,
  HeartHandshake,
} from 'lucide-react';
import styles from './FooterSection.module.css';

interface FooterSectionProps {
  onOpenHrPortal: () => void;
}

// ======================================
// =========Code ส่วนของ FooterSection Component ===============
// ======================================
export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenHrPortal,
}) => {
  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <footer id="contact" className={styles.footerWrapper}>
      <div className={styles.container}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Footer Main Columns =============== */}
        {/* ====================================== */}
        <div className={styles.footerGrid}>
          {/* คอลัมน์ที่ 1: ข้อมูลโรงพยาบาล */}
          <div className={styles.brandCol}>
            <div className={styles.brandHeader}>
              <div className={styles.logoBadge}>
                <HeartHandshake size={24} />
              </div>
              <div>
                <h2 className={styles.brandTitle}>กลุ่มงานทรัพยากรบุคคล</h2>
                <p className={styles.brandSub}>
                  โรงพยาบาลสมเด็จพระยุพราชเดชอุดม
                </p>
              </div>
            </div>

            <p className={styles.brandDesc}>
              ศูนย์กลางข้อมูลข่าวสารการรับสมัครงาน ทุนการศึกษา
              คลังแบบฟอร์มราชการ และบริการสารสนเทศบุคลากร
              สังกัดสำนักงานปลัดกระทรวงสาธารณสุข จังหวัดอุบลราชธานี
            </p>
          </div>

          {/* คอลัมน์ที่ 2: ช่องทางติดต่อและสถานที่ตั้ง */}
          <div className={styles.contactCol}>
            <h3 className={styles.colHeading}>ติดต่อกลุ่มงานทรัพยากรบุคคล</h3>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={17} className={styles.contactIcon} />
                <span>
                  ชั้น 3 อาคาร 5 โรงพยาบาลสมเด็จพระยุพราชเดชอุดม เลขที่ 299 หมู่
                  19 ถนนสถลมาร์ค ต.เมืองเดช อ.เดชอุดม จ.อุบลราชธานี 34160
                </span>
              </li>
              <li>
                <Phone size={17} className={styles.contactIcon} />
                <span>โทรศัพท์ 045-361-133 ต่อ 1305, 1306</span>
              </li>
              <li>
                <Clock size={17} className={styles.contactIcon} />
                <span>วันจันทร์ – ศุกร์ เวลา 08.30 – 16.30 น. (เว้นวันหยุดราชการ)</span>
              </li>
              <li>
                <Mail size={17} className={styles.contactIcon} />
                <span>อีเมล: hr.detudom@moph.go.th</span>
              </li>
            </ul>
          </div>

          {/* คอลัมน์ที่ 3: ลิงก์ด่วน & HR Admin */}
          <div className={styles.linksCol}>
            <h3 className={styles.colHeading}>เมนูลัดและระบบงาน</h3>
            <ul className={styles.linksList}>
              <li>
                <a href="#recruitment">ประกาศรับสมัครงานและทุนการศึกษา</a>
              </li>
              <li>
                <a href="#documents">ดาวน์โหลดแบบฟอร์ม (PDF / Word)</a>
              </li>
              <li>
                <a href="#about">วิสัยทัศน์และโครงสร้าง 4 งานหลัก</a>
              </li>
              <li>
                <a
                  href="https://www.detudomhospital.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  <span>เว็บไซต์หลักโรงพยาบาลสมเด็จพระยุพราชเดชอุดม</span>
                  <ExternalLink size={14} />
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={onOpenHrPortal}
              className={styles.adminShortcutBtn}
            >
              <Shield size={16} />
              <span>เข้าสู่ระบบ HR Admin CRUD</span>
            </button>
          </div>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ Footer Bottom Copyright =============== */}
        {/* ====================================== */}
        <div className={styles.bottomBar}>
          <p>
            © พ.ศ. 2569 กลุ่มงานทรัพยากรบุคคล โรงพยาบาลสมเด็จพระยุพราชเดชอุดม
            จังหวัดอุบลราชธานี. สงวนลิขสิทธิ์.
          </p>
          <p className={styles.bottomNote}>
            พัฒนาเพื่อยกระดับงานบริการทรัพยากรบุคคลภาครัฐ (Digital HR Portal)
          </p>
        </div>
      </div>
    </footer>
  );
};