import { useEffect, useState } from "react";

type ClockInfo = {
  dateLabel: string;
  timeLabel: string;
  dayNumber: string;
  weekdayShort: string;
};

function formatClock(now: Date): ClockInfo {
  const weekdayShort = now.toLocaleDateString("en-US", { weekday: "short" });
  const monthShort = now.toLocaleDateString("en-US", { month: "short" });
  const day = now.getDate();
  const timeLabel = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return {
    dateLabel: `${weekdayShort} ${monthShort} ${day}`,
    timeLabel,
    dayNumber: String(day),
    weekdayShort: weekdayShort.toUpperCase(),
  };
}

export function useClock(): ClockInfo {
  const [info, setInfo] = useState<ClockInfo>(() => formatClock(new Date()));

  useEffect(() => {
    const update = () => setInfo(formatClock(new Date()));
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  return info;
}
