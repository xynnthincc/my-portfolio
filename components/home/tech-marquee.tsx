import { TechIcon } from "@/components/ui/tech-icon";

const marqueeItems = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Laravel",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "Flutter",
  "Kotlin",
  "Go",
  "Docker",
  "Vercel",
  "Google Gemini",
  "Arduino",
  "ESP32",
  "Solidity/Hardhat",
];

export function TechMarquee() {
  return (
    <div className="tech-marquee" aria-label="Core technologies">
      <div className="tech-marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="tech-marquee-group" aria-hidden={dup === 1}>
            {marqueeItems.map((item) => (
              <span key={`${dup}-${item}`} className="tech-marquee-chip">
                <TechIcon name={item} size={15} colored />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
