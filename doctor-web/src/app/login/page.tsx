import { LoginForm } from "@/components/login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ reason?: string }>;
}) {
  const params = await searchParams;
  const hint =
    params?.reason === "expired"
      ? "会话已失效，请重新登录。"
      : undefined;

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <LoginForm hint={hint} />
      </section>
    </main>
  );
}
