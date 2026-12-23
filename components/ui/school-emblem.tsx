import Image from "next/image";
import { Award, Building2, Medal, Trophy } from "lucide-react";

export function SchoolEmblem({
  logo = "/images/logo/logo_smkn1cmi.png",
  alt = "SMK Negeri 1 Cimahi",
  size = "md",
}: {
  logo?: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
}) {
  const px = size === "lg" ? 84 : size === "sm" ? 40 : 64;
  return (
    <div className={`school-logo-frame is-${size}`}>
      <Image
        src={logo}
        alt={alt}
        width={px}
        height={px}
        className="school-logo-img"
      />
    </div>
  );
}

export function IssuerBadge({
  issuer,
  title,
  logo,
}: {
  issuer: string;
  title: string;
  logo?: string;
}) {
  if (logo) {
    return (
      <div className="issuer-logo-frame">
        <Image
          src={logo}
          alt={`${issuer} logo`}
          width={40}
          height={40}
          className="issuer-logo-img"
        />
      </div>
    );
  }

  const lower = title.toLowerCase();
  const isFirst = lower.includes("1st") || lower.includes("juara 1");
  const isThird = lower.includes("3rd") || lower.includes("juara 3");
  const isTop =
    lower.includes("4th") ||
    lower.includes("juara 4") ||
    lower.includes("top 10") ||
    lower.includes("10 besar");

  const Icon = isFirst
    ? Trophy
    : isThird || isTop
    ? Medal
    : issuer.toLowerCase().includes("girls")
    ? Award
    : Building2;
  const tone = isFirst
    ? "is-gold"
    : isThird
    ? "is-bronze"
    : isTop
    ? "is-accent"
    : "is-neutral";

  return (
    <div className={`issuer-badge ${tone}`} aria-hidden="true">
      <Icon size={18} />
    </div>
  );
}
