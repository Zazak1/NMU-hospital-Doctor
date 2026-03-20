import Link from "next/link";
import { DoctorShell } from "@/components/doctor-shell";
import { ErrorPanel } from "@/components/error-panel";
import { StatusPill } from "@/components/status-pill";
import { ApiRequestError, fetchDashboard } from "@/lib/api";

export default async function Home() {
  try {
    const dashboard = await fetchDashboard();
  const completedTasks = dashboard.doseTasks.filter(
    (task) => task.status === "completed",
  ).length;
  const pendingTasks = dashboard.doseTasks.filter(
    (task) => task.status === "pending",
  ).length;

  return (
    <DoctorShell userName={dashboard.user.name}>
      <section className="hero">
        <article className="hero-card">
          <div className="eyebrow">Doctor Console</div>
          <h1>以随访为中心的患者关怀台</h1>
          <p>
            聚合患者档案、家庭共享、用药依从性和复诊安排。医生只需展示二维码，患者即可扫码纳入管理，并进入同一关怀群组。
          </p>
          <div className="chip-row" style={{ marginTop: 20 }}>
            <span className="chip">扫码入组</span>
            <span className="chip">用药打卡</span>
            <span className="chip">复诊提醒</span>
            <span className="chip">AI 风险提示</span>
          </div>
        </article>

        <aside className="hero-card hero-aside">
          <div>
            <div className="eyebrow">当前值班</div>
            <h2 style={{ fontSize: 28, marginTop: 12 }}>{dashboard.user.name}</h2>
            <p style={{ marginTop: 10 }}>
              演示环境默认以医生身份加载，可直接查看患者管理和关怀群。
            </p>
          </div>
          <div className="code-card">
            <div className="eyebrow" style={{ color: "#b8f0e8" }}>
              医生展示二维码编码
            </div>
            <code>{dashboard.careGroups[0]?.qrToken ?? "QR:doctor-1"}</code>
          </div>
        </aside>
      </section>

      <section className="metric-grid">
        <article className="metric-card">
          <span>管理中的患者</span>
          <strong>{dashboard.patients.length}</strong>
        </article>
        <article className="metric-card">
          <span>今日已打卡</span>
          <strong>{completedTasks}</strong>
        </article>
        <article className="metric-card">
          <span>待处理提醒</span>
          <strong>{pendingTasks + dashboard.careGroups.length}</strong>
        </article>
      </section>

      <section className="dashboard-grid">
        <div className="stack">
          <article className="list-card">
            <div className="section-title">
              <h2>患者列表</h2>
              <span className="muted">最近打卡和复诊状态</span>
            </div>
            <div className="patient-list">
              {dashboard.careGroups.map((group) => (
                <Link
                  key={group.id}
                  href={`/patients/${group.patientProfileId}`}
                  className="patient-card"
                >
                  <div className="patient-top">
                    <div>
                      <h3>{group.patientName}</h3>
                      <div className="patient-meta" style={{ marginTop: 10 }}>
                        {group.caregiverNames.map((name) => (
                          <span key={name} className="chip">
                            家属 {name}
                          </span>
                        ))}
                      </div>
                    </div>
                    <StatusPill
                      tone={group.unreadCount > 0 ? "warning" : "success"}
                    >
                      {group.unreadCount > 0
                        ? `${group.unreadCount} 条未读`
                        : "消息已读"}
                    </StatusPill>
                  </div>
                  <div
                    className="row muted"
                    style={{ marginTop: 16, fontSize: 14 }}
                  >
                    <span>
                      下次复诊 {new Date(group.nextFollowUpAt).toLocaleString("zh-CN")}
                    </span>
                    <span>
                      最近打卡{" "}
                      {group.lastCheckInAt
                        ? new Date(group.lastCheckInAt).toLocaleString("zh-CN")
                        : "暂无"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </article>

          <article className="list-card">
            <div className="section-title">
              <h2>今日打卡时间线</h2>
              <span className="muted">患者与家属共享可见</span>
            </div>
            <div className="timeline">
              {dashboard.doseTasks.map((task) => (
                <div className="timeline-item" key={task.id}>
                  <div className="mono muted">
                    {new Date(task.scheduledAt).toLocaleTimeString("zh-CN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  <div>
                    <strong>{task.medicationTitle}</strong>
                    <p className="muted" style={{ marginTop: 6 }}>
                      {task.dosage} · {task.instructions}
                    </p>
                  </div>
                  <StatusPill
                    tone={
                      task.status === "completed"
                        ? "success"
                        : task.status === "missed"
                          ? "danger"
                          : "warning"
                    }
                  >
                    {task.status === "completed" ? "已打卡" : "待提醒"}
                  </StatusPill>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="stack">
          <article className="action-card">
            <div className="section-title">
              <h3>关怀群概览</h3>
              <span className="muted">IM 适配层已建模</span>
            </div>
            <div className="timeline">
              {dashboard.careGroups.map((group) => (
                <div className="timeline-item" key={group.id}>
                  <div className="mono muted">{group.id}</div>
                  <div>
                    <strong>{group.patientName} 关怀群</strong>
                    <p className="muted" style={{ marginTop: 6 }}>
                      医生 {group.doctorName}，家属 {group.caregiverNames.join("、") || "未加入"}
                    </p>
                  </div>
                  <StatusPill tone="success">已同步</StatusPill>
                </div>
              ))}
            </div>
          </article>

          <article className="info-card">
            <div className="section-title">
              <h3>复诊安排</h3>
            </div>
            <div className="timeline">
              {dashboard.followUps.map((followUp) => (
                <div className="timeline-item" key={followUp.id}>
                  <div className="mono muted">
                    {new Date(followUp.scheduledAt).toLocaleDateString("zh-CN")}
                  </div>
                  <div>
                    <strong>{followUp.location}</strong>
                    <p className="muted" style={{ marginTop: 6 }}>
                      {followUp.notes}
                    </p>
                  </div>
                  <StatusPill tone="warning">待回诊</StatusPill>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </DoctorShell>
  );
  } catch (error) {
    if (!(error instanceof ApiRequestError)) {
      throw error;
    }

    return (
      <DoctorShell>
        <ErrorPanel title="无法加载总览数据" message={error.message} />
      </DoctorShell>
    );
  }
}
