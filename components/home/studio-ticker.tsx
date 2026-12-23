export type TickerStyle = "solid" | "outline" | "serif-italic" | "muted-italic" | "mono-accent";
export type TickerSeparator = "spark" | "arrow" | "diamond" | "slash";

export interface TickerSegment {
  text: string;
  style: TickerStyle;
  sep?: TickerSeparator;
}

function SeparatorGlyph({ type = "spark" }: { type?: TickerSeparator }) {
  if (type === "arrow") {
    return (
      <span className="ticker-sep is-arrow" aria-hidden="true">
        →
      </span>
    );
  }
  if (type === "diamond") {
    return (
      <span className="ticker-sep is-diamond" aria-hidden="true">
        ◆
      </span>
    );
  }
  if (type === "slash") {
    return (
      <span className="ticker-sep is-slash" aria-hidden="true">
        /
      </span>
    );
  }
  return (
    <span className="ticker-sep is-spark" aria-hidden="true">
      ✦
    </span>
  );
}

export function StudioTicker({ items }: { items: TickerSegment[] }) {
  return (
    <div className="studio-ticker-v2" aria-hidden="true">
      <div className="studio-ticker-v2-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="studio-ticker-v2-group">
            {items.map((item, idx) => (
              <span key={`${dup}-${idx}-${item.text}`} className="ticker-seg">
                <span className={`ticker-word is-${item.style}`}>{item.text}</span>
                <SeparatorGlyph type={item.sep} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
