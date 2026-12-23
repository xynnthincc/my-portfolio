"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) {
    return (
      <span className="header-clock" aria-hidden="true">
        IDN · --:--
      </span>
    );
  }

  return (
    <span className="header-clock" title="Local time in Cimahi, Indonesia (WIB)">
      <span className="status-dot" aria-hidden="true" />
      <span>IDN · {time} WIB</span>
    </span>
  );
}
