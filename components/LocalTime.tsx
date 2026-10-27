"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Makassar",
  hour: "2-digit",
  minute: "2-digit",
});

/** The current time at the villa, for leaders planning from abroad. */
export default function LocalTime() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="t-lead max-w-[22ch]">
      {now ? (
        <>
          It is <time className="tabular-nums">{now}</time> in Kerobokan right now.
        </>
      ) : (
        "Kerobokan, Bali. Central Indonesia Time."
      )}
    </p>
  );
}
