import {
  siAndroid,
  siAnthropic,
  siArduino,
  siCplusplus,
  siDart,
  siDocker,
  siEspressif,
  siExpress,
  siFirebase,
  siFlutter,
  siFramer,
  siGithub,
  siGithubactions,
  siGo,
  siGooglegemini,
  siHtml5,
  siInstagram,
  siJavascript,
  siKotlin,
  siKubernetes,
  siLaravel,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpencv,
  siPhp,
  siPlatformio,
  siPnpm,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siSolidity,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWagmi,
} from "simple-icons";
import {
  Blocks,
  Bot,
  Code2,
  Cpu,
  Globe,
  Layers,
  Palette,
  Sparkles,
  Wallet,
} from "lucide-react";

interface BrandEntry {
  path: string;
  hex: string;
  monochrome?: boolean;
}

const brandMap: Record<string, BrandEntry> = {
  typescript: { path: siTypescript.path, hex: "#3178C6" },
  javascript: { path: siJavascript.path, hex: "#F7DF1E" },
  kotlin: { path: siKotlin.path, hex: "#7F52FF" },
  python: { path: siPython.path, hex: "#3776AB" },
  dart: { path: siDart.path, hex: "#0175C2" },
  "c/c++/c#": { path: siCplusplus.path, hex: "#00599C" },
  "c++ (firmware)": { path: siCplusplus.path, hex: "#00599C" },
  php: { path: siPhp.path, hex: "#777BB4" },
  "next.js": { path: siNextdotjs.path, hex: "#000000", monochrome: true },
  react: { path: siReact.path, hex: "#61DAFB" },
  "react native (expo)": { path: siReact.path, hex: "#61DAFB" },
  "tailwind css": { path: siTailwindcss.path, hex: "#06B6D4" },
  "framer motion": { path: siFramer.path, hex: "#0055FF", monochrome: true },
  "html/css": { path: siHtml5.path, hex: "#E34F26" },
  express: { path: siExpress.path, hex: "#000000", monochrome: true },
  nestjs: { path: siNestjs.path, hex: "#E0234E" },
  "node.js": { path: siNodedotjs.path, hex: "#5FA04E" },
  go: { path: siGo.path, hex: "#00ADD8" },
  prisma: { path: siPrisma.path, hex: "#2D3748", monochrome: true },
  flutter: { path: siFlutter.path, hex: "#02569B" },
  "android (java/kotlin)": { path: siAndroid.path, hex: "#3DDC84" },
  mysql: { path: siMysql.path, hex: "#4479A1" },
  postgresql: { path: siPostgresql.path, hex: "#4169E1" },
  supabase: { path: siSupabase.path, hex: "#3FCF8E" },
  firebase: { path: siFirebase.path, hex: "#DD2C00" },
  sqlite: { path: siSqlite.path, hex: "#003B57" },
  arduino: { path: siArduino.path, hex: "#00878F" },
  esp32: { path: siEspressif.path, hex: "#E7352C" },
  platformio: { path: siPlatformio.path, hex: "#F5822A" },
  "google gemini": { path: siGooglegemini.path, hex: "#8E75B2" },
  claude: { path: siAnthropic.path, hex: "#D97757" },
  "yolo / opencv": { path: siOpencv.path, hex: "#5C3EE8" },
  docker: { path: siDocker.path, hex: "#2496ED" },
  kubernetes: { path: siKubernetes.path, hex: "#326CE5" },
  vercel: { path: siVercel.path, hex: "#000000", monochrome: true },
  "github actions": { path: siGithubactions.path, hex: "#2088FF" },
  "npm/pnpm": { path: siPnpm.path, hex: "#F69220" },
  laravel: { path: siLaravel.path, hex: "#FF2D20" },
  "solidity/hardhat": { path: siSolidity.path, hex: "#363636", monochrome: true },
  wagmi: { path: siWagmi.path, hex: "#1C1B22", monochrome: true },
  github: { path: siGithub.path, hex: "#181717", monochrome: true },
  instagram: { path: siInstagram.path, hex: "#E4405F" },
};

export function TechIcon({
  name,
  size = 15,
  colored = false,
}: {
  name: string;
  size?: number;
  colored?: boolean;
}) {
  const key = name.trim().toLowerCase();
  const entry = brandMap[key];

  if (entry) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="tech-brand-svg"
        style={colored && !entry.monochrome ? { color: entry.hex } : undefined}
      >
        <path d={entry.path} />
      </svg>
    );
  }

  if (key === "linkedin") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="tech-brand-svg"
        style={colored ? { color: "#0A66C2" } : undefined}
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (key.includes("openai")) {
    return <Sparkles size={size} aria-hidden="true" className="tech-brand-svg" />;
  }
  if (key.includes("metamask")) {
    return <Wallet size={size} aria-hidden="true" className="tech-brand-svg" />;
  }
  if (key.includes("viem")) {
    return <Blocks size={size} aria-hidden="true" className="tech-brand-svg" />;
  }
  if (key.includes("ui/ux")) {
    return <Palette size={size} aria-hidden="true" className="tech-brand-svg" />;
  }
  if (key.includes("web") || key.includes("website")) {
    return <Globe size={size} aria-hidden="true" className="tech-brand-svg" />;
  }
  if (key.includes("frontend")) {
    return <Layers size={size} aria-hidden="true" className="tech-brand-svg" />;
  }
  if (key.includes("ai")) {
    return <Bot size={size} aria-hidden="true" className="tech-brand-svg" />;
  }
  if (key.includes("iot") || key.includes("embedded")) {
    return <Cpu size={size} aria-hidden="true" className="tech-brand-svg" />;
  }

  return <Code2 size={size} aria-hidden="true" className="tech-brand-svg" />;
}
