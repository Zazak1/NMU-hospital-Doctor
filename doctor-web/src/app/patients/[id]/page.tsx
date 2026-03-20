import { DoctorActions } from "@/components/doctor-actions";
import { DoctorShell } from "@/components/doctor-shell";
import { ErrorPanel } from "@/components/error-panel";
import { StatusPill } from "@/components/status-pill";
import { ApiRequestError, fetchPatientDetail } from "@/lib/api";

export default async function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const detail = await fetchPatientDetail(id);

  return (
    <DoctorShell userName={detail.careGroup?.doctorName}>
      <section className="hero" style={{ marginBottom: 18 }}>
        <article className="hero-card">
          <div className="eyebrow">Patient Detail</div>
          <h1 style={{ fontSize: 42 }}>{detail.patient.patientName}</h1>
          <p>{detail.patient.diagnosis}</p>
          <div className="chip-row" style={{ marginTop: 18 }}>
            <span className="chip">
              初诊 {new Date(detail.patient.firstVisitAt).toLocaleDateString("zh-CN")}
            </span>
            <span className="chip">
              下次回诊{" "}
              {new Date(detail.patient.nextFollowUpAt).toLocaleString("zh-CN")}
            </span>
            <span className="chip">群组 {detail.careGroup?.id ?? "待创建"}</span>
          </div>
        </article>
        <aside className="hero-card hero-aside">
          <div>
            <div className="eyebrow">Family Share</div>
            <h2 style={{ fontSize: 28, marginTop: 12 }}>共享家属</h2>
          </div>
          <div className="chip-row">
            {detail.familyMembers.map((member) => (
              <span key={member.id} className="chip">
                {member.relationship} · {member.name}
              </span>
            ))}
          </div>
        </aside>
      </section>

      <section className="detail-grid">
        <div className="stack">
          <section>
            <div className="section-title">
              <h2>用药计划</h2>
            </div>
            <div className="stack">
              {detail.medicationPlans.map((plan) => (
                <article key={plan.id} className="info-card">
                  <div className="row">
                    <div>
                      <strong>{plan.title}</strong>
                      <p className="muted" style={{ marginTop: 6 }}>
                        {plan.notes || "暂无备注"}
                      </p>
                    </div>
                    <StatusPill
                      tone={plan.source === "prescribed" ? "success" : "warning"}
                    >
                      {plan.source === "prescribed" ? "医生医嘱" : "患者自建"}
                    </StatusPill>
                  </div>
                  <div className="timeline" style={{ marginTop: 12 }}>
                    {plan.doses.map((dose) => (
                      <div className="timeline-item" key={dose.id}>
                        <div className="mono muted">{dose.scheduledTime}</div>
                        <div>
                          <strong>{dose.dosage}</strong>
                          <p className="muted" style={{ marginTop: 6 }}>
                            {dose.instructions}
                          </p>
                        </div>
                        <span className="chip">{dose.label}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <div className="section-title">
              <h2>打卡与复诊时间线</h2>
            </div>
            <div className="timeline">
              {detail.doseTasks.map((task) => (
                <div key={task.id} className="timeline-item">
                  <div className="mono muted">
                    {new Date(task.scheduledAt).toLocaleString("zh-CN")}
                  </div>
                  <div>
                    <strong>{task.dosage}</strong>
                    <p className="muted" style={{ marginTop: 6 }}>
                      {task.medicationTitle}
                    </p>
                  </div>
                  <StatusPill
                    tone={task.status === "completed" ? "success" : "warning"}
                  >
                    {task.status === "completed" ? "已打卡" : "待执行"}
                  </StatusPill>
                </div>
              ))}
              {detail.followUps.map((followUp) => (
                <div key={followUp.id} className="timeline-item">
                  <div className="mono muted">
                    {new Date(followUp.scheduledAt).toLocaleString("zh-CN")}
                  </div>
                  <div>
                    <strong>{followUp.location}</strong>
                    <p className="muted" style={{ marginTop: 6 }}>
                      {followUp.notes}
                    </p>
                  </div>
                  <StatusPill tone="warning">复诊提醒</StatusPill>
                </div>
              ))}
            </div>
          </section>
        </div>

        <DoctorActions patientProfileId={detail.patient.id} />
      </section>
    </DoctorShell>
  );
  } catch (error) {
    if (!(error instanceof ApiRequestError)) {
      throw error;
    }

    return (
      <DoctorShell>
        <ErrorPanel title="无法加载患者详情" message={error.message} />
      </DoctorShell>
    );
  }
}
