import Link from "next/link";

type Props = { size?: "sm" | "md" | "lg"; tone?: "gold" | "cream" | "green"; subtitle?: boolean };

/** Text wordmark set in the brand fonts (Woodland + Sinclaire), so it stays sharp at any size. */
export default function Logo({ size = "md", tone = "cream", subtitle = true }: Props) {
  return (
    <Link href="/" className={`logo logo--${size} logo--${tone}`} aria-label="año home">
      <span className="logo__word">año</span>
      {subtitle && <span className="logo__sub">Restaurant &amp; Bar Consulting</span>}
    </Link>
  );
}
