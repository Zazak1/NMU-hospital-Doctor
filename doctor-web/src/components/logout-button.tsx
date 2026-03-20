"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    setError("");

    startTransition(async () => {
      try {
        await fetch("/bff/logout", {
          method: "POST",
        });
      } catch {
        setError("退出登录失败，请稍后重试。");
        return;
      }

      router.push("/login");
      router.refresh();
    });
  }

  return (
    <div className="logout-stack">
      <button
        type="button"
        className="ghost-button"
        onClick={handleLogout}
        disabled={isPending}
      >
        {isPending ? "退出中..." : "退出登录"}
      </button>
      {error ? <span className="inline-error">{error}</span> : null}
    </div>
  );
}
