import Image from "next/image";

type BrandMarkProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  size?: number;
  compact?: boolean;
};

export function BrandMark({
  eyebrow,
  title,
  subtitle,
  size = 72,
      compact = false,
}: BrandMarkProps) {
  return (
    <div className={`brand-mark${compact ? " brand-mark-compact" : ""}`}>
      <Image
        src="/brand-pill.svg"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="brand-mark-icon"
      />
      <div className="brand-mark-copy">
        <div className="eyebrow">{eyebrow}</div>
        <strong className="brand-mark-title">{title}</strong>
        {subtitle ? <p className="brand-mark-subtitle muted">{subtitle}</p> : null}
      </div>
    </div>
  );
}
