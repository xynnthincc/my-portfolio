import { ArrowRight, ArrowUpRight } from "lucide-react";

export function IconSwap({
  direction = "right",
  size = 16,
}: {
  direction?: "right" | "up-right";
  size?: number;
}) {
  const Icon = direction === "up-right" ? ArrowUpRight : ArrowRight;
  const cls = direction === "right" ? "icon-swap is-horizontal" : "icon-swap";

  return (
    <span className={cls} aria-hidden="true">
      <Icon size={size} className="icon-main" />
      <Icon size={size} className="icon-clone" />
    </span>
  );
}
