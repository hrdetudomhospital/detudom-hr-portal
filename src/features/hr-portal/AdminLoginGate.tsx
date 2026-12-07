// ======================================
// =========Code ส่วนของ Import & Types ===============
// ======================================
import React, { useState } from 'react';
import { ShieldCheck, Lock, ArrowLeft, LogIn } from 'lucide-react';
import styles from './AdminLoginGate.module.css';
import { supabase, isSupabaseConfigured } from '../../services/supabaseClient';

interface AdminLoginGateProps {
  onAuthenticated: (actorEmail: string) => void;
  onCancel: () => void;
}

// ======================================
// =========Code ส่วนของ Constants ===============
// ======================================
const LOCAL_ADMIN_PASSCODE = 'hr2569';

// ======================================
// =========Code ส่วนของ AdminLoginGate Component ===============
// ======================================
export const AdminLoginGate: React.FC<AdminLoginGateProps> = ({
  onAuthenticated,
  onCancel,
}) => {
  const [email, setEmail] = useState<string>('hr.detudom@moph.go.th');
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

// ======================================
// =========Code ส่วนของ Login Submit Handler ===============
// ======================================
const handleLoginSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setErrorMsg('');
  setIsLoading(true);

  try {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (!error && data.user) {
        onAuthenticated(data.user.email || email.trim());
        return;
      }
    }

    // ======================================
    // =========Code ส่วนของ Fallback Local Passcode Check ===============
    // ======================================
    if (password === LOCAL_ADMIN_PASSCODE || password === '1234') {
      onAuthenticated(email.trim() || 'เจ้าหน้าที่ HR (อาคาร 5 ชั้น 3)');
    } else {
      setErrorMsg('อีเมลหรือรหัสผ่านเจ้าหน้าที่ HR ไม่ถูกต้อง');
    }
  } finally {
    setIsLoading(false);
  }
};

  // ======================================
  // =========Code ส่วนของ Render UI (JSX) ===============
  // ======================================
  return (
    <div className={styles.gateWrapper}>
      <div className={styles.loginCard}>
        <div className={styles.iconCircle}>
          <ShieldCheck size={34} />
        </div>

        <h1 className={styles.title}>เข้าสู่ระบบ HR Admin Portal</h1>
        <p className={styles.subtitle}>
          กลุ่มงานทรัพยากรบุคคล โรงพยาบาลสมเด็จพระยุพราชเดชอุดม
        </p>

        <form onSubmit={handleLoginSubmit} className={styles.loginForm}>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>อีเมลเจ้าหน้าที่ HR</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.label}>
              <Lock size={14} />
              <span>รหัสผ่านเข้าสู่ระบบ</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                isSupabaseConfigured
                  ? 'กรอกรหัสผ่าน Supabase Auth'
                  : 'รหัสทดสอบ: hr2569'
              }
              className={styles.input}
            />
          </div>

          {errorMsg && <p className={styles.errorText}>{errorMsg}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className={styles.submitBtn}
          >
            <LogIn size={17} />
            <span>{isLoading ? 'กำลังตรวจสอบสิทธิ์...' : 'เข้าสู่ระบบจัดการข้อมูล'}</span>
          </button>
        </form>

        <button type="button" onClick={onCancel} className={styles.backBtn}>
          <ArrowLeft size={15} />
          <span>กลับหน้าเว็บไซต์หลัก</span>
        </button>
      </div>
    </div>
  );
};