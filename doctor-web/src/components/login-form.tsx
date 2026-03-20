"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { BrandMark } from "./brand-mark";

export function LoginForm({ hint }: { hint?: string }) {
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const username = String(formData.get("username") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    startTransition(async () => {
      const response = await fetch("/bff/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      }).catch(() => null);

      if (!response) {
        setError("无法连接登录服务，请稍后重试。");
        return;
      }

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { message?: string }
          | null;
        setError(payload?.message ?? "登录失败，请检查账号和密码。");
        return;
      }

      router.push("/");
      router.refresh();
    });
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <BrandMark
        eyebrow="Doctor Login"
        title="登录医生管理后台"
        subtitle="使用已经创建的医生账号登录。"
      />
      <p className="auth-copy">
        使用已经创建的医生账号登录。若启用了演示数据，可使用
        <strong> doctor_demo / Demo123456 </strong>
        进行验证。
      </p>
      {hint ? <p className="auth-hint">{hint}</p> : null}
      <label className="auth-field">
        <span>用户名</span>
        <input name="username" autoComplete="username" required />
      </label>
      <label className="auth-field">
        <span>密码</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          minLength={8}
          required
        />
      </label>
      {error ? <p className="auth-error">{error}</p> : null}
      <button type="submit" className="auth-submit" disabled={isPending}>
        {isPending ? "登录中..." : "进入工作台"}
      </button>
    </form>
  );
}
