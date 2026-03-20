import Link from "next/link";
import { LogoutButton } from "./logout-button";

export function DoctorShell({
  children,
  userName,
}: {
  children: React.ReactNode;
  userName?: string;
}) {
  return (
    <div className="page-shell">
      <header
        className="panel"
        style={{
          padding: 18,
          marginBottom: 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
        >
        <div>
          <div className="eyebrow">Hospital Care</div>
          <strong style={{ fontSize: 22 }}>医生管理后台</strong>
          <p className="muted" style={{ marginTop: 8 }}>
            {userName ? `当前登录：${userName}` : "当前未展示登录用户"}
          </p>
        </div>
        <div className="shell-actions">
          <nav className="chip-row">
            <Link href="/" className="chip">
              总览
            </Link>
            <Link href="/patients/patient-profile-1" className="chip">
              患者详情
            </Link>
          </nav>
          <LogoutButton />
        </div>
      </header>
      {children}
    </div>
  );
}
