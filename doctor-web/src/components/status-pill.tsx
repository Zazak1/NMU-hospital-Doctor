type StatusPillProps = {
  children: React.ReactNode;
  tone?: "success" | "warning" | "danger";
};

export function StatusPill({
  children,
  tone = "warning",
}: StatusPillProps) {
  return <span className={`pill ${tone}`}>{children}</span>;
}
