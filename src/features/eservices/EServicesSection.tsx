// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState } from 'react';
import {
  FileCheck,
  CalendarPlus,
  Receipt,
  Database,
  CheckCircle2,
  ArrowUpRight,
  X,
  Send,
} from 'lucide-react';
import styles from './EServicesSection.module.css';

interface EServiceCardItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  actionLabel: string;
  mode: 'modal_request' | 'external_link';
  externalUrl?: string;
  icon: React.ReactNode;
}

// ======================================
// =========Code ส่วนของ Services Data ===============
// ======================================
const E_SERVICES_LIST: EServiceCardItem[] = [
  {
    id: 'cert-request',
    title: 'ขอหนังสือรับรองเงินเดือน / การปฏิบัติงาน',
    subtitle:
      'ยื่นคำร้องขอหนังสือรับรองออนไลน์ ล่วงหน้า 2 วันทำการ ลดเวลารอคอย ณ อาคาร 5 ชั้น 3',
    badge: 'บริการยอดนิยม',
    actionLabel: 'ยื่นคำร้องออนไลน์',
    mode: 'modal_request',
    icon: <FileCheck size={24} />,
  },
  {
    id: 'leave-system',
    title: 'ระบบยื่นใบลาอิเล็กทรอนิกส์ (e-Leave)',
    subtitle:
      'ยื่นใบลาป่วย ลากิจ ลาพักผ่อน และตรวจสอบวันลาสะสมประจำปีงบประมาณ',
    badge: 'บุคลากรภายใน',
    actionLabel: 'เปิดระบบยื่นใบลา',
    mode: 'modal_request',
    icon: <CalendarPlus size={24} />,
  },
  {
    id: 'payroll-slip',
    title: 'ตรวจสอบสลิปเงินเดือนและค่าตอบแทน (พ.ต.ส. / OT)',
    subtitle:
      'ดาวน์โหลดหนังสือรับรองการหักภาษี ณ ที่จ่าย (50 ทวิ) และสลิปรายเดือน',
    badge: 'การเงินและบัญชี',
    actionLabel: 'เข้าสู่ระบบสลิปเงินเดือน',
    mode: 'external_link',
    externalUrl: 'https://www.detudomhospital.org',
    icon: <Receipt size={24} />,
  },
  {
    id: 'dpis-portal',
    title: 'ฐานข้อมูลทะเบียนประวัติ ก.พ.7 (DPIS 6)',
    subtitle:
      'ตรวจสอบข้อมูลประวัติการรับราชการ การเลื่อนขั้นเงินเดือน และเครื่องราชอิสริยาภรณ์',
    badge: 'สำนักงาน ก.พ.',
    actionLabel: 'เชื่อมต่อระบบ DPIS',
    mode: 'external_link',
    externalUrl: 'https://www.ocsc.go.th',
    icon: <Database size={24} />,
  },
];

// ======================================
// =========Code ส่วนของ EServicesSection Component ===============
// ======================================
export const EServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] =
    useState<EServiceCardItem | null>(null);
  const [staffFullName, setStaffFullName] = useState<string>('');
  const [staffDepartment, setStaffDepartment] = useState<string>('');
  const [requestDetail, setRequestDetail] = useState<string>('');
  const [submittedTicketId, setSubmittedTicketId] = useState<string>('');

  // ======================================
  // =========Code ส่วนของ Handlers ===============
  // ======================================
  const handleOpenModal = (service: EServiceCardItem) => {
    setSelectedService(service);
    setSubmittedTicketId('');
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffFullName.trim()) return;
    const randomCode = `HR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicketId(randomCode);
  };

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <section id="eservices" className={styles.sectionWrapper}>
      <div className={styles.container}>
        {/* ====================================== */}
        {/* =========Code ส่วนของ Section Header =============== */}
        {/* ====================================== */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>
            <span>DIGITAL HR E-SERVICES</span>
          </span>
          <h2 className={styles.sectionTitle}>
            บริการบุคลากรออนไลน์ (E-Services)
          </h2>
          <p className={styles.sectionSubtitle}>
            ช่องทางอำนวยความสะดวกสำหรับข้าราชการ พนักงานราชการ พกส. และลูกจ้าง
            โรงพยาบาลสมเด็จพระยุพราชเดชอุดม
          </p>
        </div>

        {/* ====================================== */}
        {/* =========Code ส่วนของ E-Services Grid =============== */}
        {/* ====================================== */}
        <div className={styles.servicesGrid}>
          {E_SERVICES_LIST.map((service) => (
            <article key={service.id} className={styles.serviceCard}>
              <div className={styles.cardTopRow}>
                <div className={styles.iconWrapper}>{service.icon}</div>
                <span className={styles.serviceBadge}>{service.badge}</span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceSubtitle}>{service.subtitle}</p>
              </div>

              {service.mode === 'modal_request' ? (
                <button
                  type="button"
                  onClick={() => handleOpenModal(service)}
                  className={styles.actionBtnPrimary}
                >
                  <span>{service.actionLabel}</span>
                  <ArrowUpRight size={16} />
                </button>
              ) : (
                <a
                  href={service.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionBtnSecondary}
                >
                  <span>{service.actionLabel}</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* ====================================== */}
      {/* =========Code ส่วนของ Quick Request Modal =============== */}
      {/* ====================================== */}
      {selectedService && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setSelectedService(null)}
        >
          <div
            className={styles.modalBox}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>{selectedService.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className={styles.closeModalBtn}
                aria-label="ปิดหน้าต่าง"
              >
                <X size={18} />
              </button>
            </div>

            {submittedTicketId ? (
              <div className={styles.successBox}>
                <CheckCircle2 size={44} className={styles.successIcon} />
                <h4>ส่งคำร้องเข้าสู่ระบบกลุ่มงานทรัพยากรบุคคลแล้ว</h4>
                <p>
                  เลขที่อ้างอิงคำร้อง: <strong>{submittedTicketId}</strong>
                </p>
                <p className={styles.successNote}>
                  เจ้าหน้าที่จะดำเนินการตรวจสอบและแจ้งผลกลับภายใน 1–2 วันทำการ
                  (ติดต่อสอบถามโทร 045-361-133 ต่อ 1305)
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className={styles.actionBtnPrimary}
                >
                  เสร็จสิ้น
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitRequest} className={styles.modalForm}>
                <div className={styles.formField}>
                  <label className={styles.fieldLabel}>
                    ชื่อ-นามสกุล และตำแหน่ง *
                  </label>
                  <input
                    type="text"
                    required
                    value={staffFullName}
                    onChange={(e) => setStaffFullName(e.target.value)}
                    placeholder="เช่น นายวรินทร์ ภัทรสิริโชติรันต์ ตำแหน่งนักวิชาการคอมพิวเตอร์"
                    className={styles.fieldInput}
                  />
                </div>

                <div className={styles.formField}>
                  <label className={styles.fieldLabel}>
                    กลุ่มงาน / หอผู้ป่วยที่สังกัด *
                  </label>
                  <input
                    type="text"
                    required
                    value={staffDepartment}
                    onChange={(e) => setStaffDepartment(e.target.value)}
                    placeholder="เช่น กลุ่มงานเภสัชกรรม / กลุ่มการพยาบาล"
                    className={styles.fieldInput}
                  />
                </div>

                <div className={styles.formField}>
                  <label className={styles.fieldLabel}>
                    รายละเอียดเพิ่มเติม / วัตถุประสงค์การใช้เอกสาร *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={requestDetail}
                    onChange={(e) => setRequestDetail(e.target.value)}
                    placeholder="ระบุรายละเอียด เช่น ขอหนังสือรับรองเงินเดือนเพื่อยื่นกู้สหกรณ์ออมทรัพย์ จำนวน 1 ฉบับ"
                    className={styles.fieldTextarea}
                  />
                </div>

                <div className={styles.modalFooter}>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className={styles.cancelBtn}
                  >
                    ยกเลิก
                  </button>
                  <button type="submit" className={styles.submitBtn}>
                    <Send size={15} />
                    <span>ส่งคำร้อง</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};