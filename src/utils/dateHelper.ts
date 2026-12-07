// ======================================
// =========Code ส่วนของ Date & Auto-Expire Helpers ===============
// ======================================

/**
 * ตรวจสอบว่าประกาศหมดเขตรับสมัครหรือยัง โดยเทียบกับวันที่อ้างอิง (รูปแบบ YYYY-MM-DD)
 */
export const isPostExpired = (
  deadlineIso: string,
  referenceDateIso: string
): boolean => {
  if (!deadlineIso || !referenceDateIso) return false;
  return referenceDateIso > deadlineIso;
};

/**
 * แปลงวันที่ ISO (YYYY-MM-DD) เป็นรูปแบบภาษาไทย พ.ศ. เช่น 23 พ.ย. 2569
 */
export const formatThaiShortDate = (isoDate: string): string => {
  const thaiMonths = [
    'ม.ค.',
    'ก.พ.',
    'มี.ค.',
    'เม.ย.',
    'พ.ค.',
    'มิ.ย.',
    'ก.ค.',
    'ส.ค.',
    'ก.ย.',
    'ต.ค.',
    'พ.ย.',
    'ธ.ค.',
  ];

  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;

  const yearAd = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  if (Number.isNaN(yearAd) || monthIndex < 0 || monthIndex > 11) {
    return isoDate;
  }

  return `${day} ${thaiMonths[monthIndex]} ${yearAd + 543}`;
};

/**
 * คืนค่าวันที่ปัจจุบันในรูปแบบ YYYY-MM-DD ตามเวลาท้องถิ่น
 */
export const getTodayIso = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};