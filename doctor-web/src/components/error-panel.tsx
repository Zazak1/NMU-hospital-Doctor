export function ErrorPanel({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <section className="info-card">
      <div className="section-title">
        <h2>{title}</h2>
      </div>
      <p className="error-copy">{message}</p>
      <p className="muted" style={{ marginTop: 10 }}>
        请确认 API 服务、数据库和 Redis 均已正常启动。
      </p>
    </section>
  );
}
