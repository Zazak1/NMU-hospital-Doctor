"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTransition } from "react";

export function DoctorActions({ patientProfileId }: { patientProfileId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  async function submitJson(path: string, payload: unknown, successMessage: string) {
    setMessage("");
    setError("");

    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.status === 401) {
      router.push("/login?reason=expired");
      router.refresh();
      return;
    }

    const payloadMessage = (await response.json().catch(() => null)) as
      | { message?: string }
      | null;

    if (!response.ok) {
      setError(payloadMessage?.message ?? "提交失败，请稍后重试。");
      return;
    }

    setMessage(successMessage);
    router.refresh();
  }

  return (
    <div className="stack">
      <section className="action-card">
        <div className="section-title">
          <h3>新增复诊提醒</h3>
        </div>
        <form
          className="form-grid"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            startTransition(() => {
              void submitJson(
                "/bff/follow-up-plans",
                {
                  patientProfileId,
                  scheduledAt: formData.get("scheduledAt"),
                  location: formData.get("location"),
                  notes: formData.get("notes"),
                },
                "复诊计划已创建",
              );
            });
          }}
        >
          <input type="datetime-local" name="scheduledAt" required />
          <input name="location" placeholder="门诊地点" required />
          <textarea name="notes" placeholder="复诊说明" required />
          <button type="submit" disabled={isPending}>
            {isPending ? "提交中..." : "保存复诊安排"}
          </button>
        </form>
      </section>

      <section className="action-card">
        <div className="section-title">
          <h3>新增用药计划</h3>
        </div>
        <form
          className="form-grid"
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            startTransition(() => {
              void submitJson(
                "/bff/medication-plans",
                {
                  patientProfileId,
                  title: formData.get("title"),
                  notes: formData.get("notes"),
                  startDate: formData.get("startDate"),
                  source: "prescribed",
                  doses: [
                    {
                      label: formData.get("label"),
                      dosage: formData.get("dosage"),
                      scheduledTime: formData.get("scheduledTime"),
                      instructions: formData.get("instructions"),
                    },
                  ],
                },
                "用药计划已创建",
              );
            });
          }}
        >
          <input name="title" placeholder="计划名称" required />
          <input type="date" name="startDate" required />
          <input name="label" placeholder="服药时段，如 早晨" required />
          <input name="scheduledTime" placeholder="08:00" required />
          <input name="dosage" placeholder="药物与剂量" required />
          <textarea name="instructions" placeholder="服用说明" required />
          <textarea name="notes" placeholder="计划备注" />
          <button type="submit" disabled={isPending}>
            {isPending ? "提交中..." : "保存用药计划"}
          </button>
        </form>
      </section>

      {error ? (
        <section className="action-card">
          <strong className="error-copy">{error}</strong>
        </section>
      ) : null}

      {message ? (
        <section className="action-card">
          <strong>{message}</strong>
          <p className="muted" style={{ marginTop: 8 }}>
            数据已提交到后端，页面刷新后会展示最新结果。
          </p>
        </section>
      ) : null}
    </div>
  );
}
