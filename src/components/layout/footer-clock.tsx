"use client";

import { useSyncExternalStore } from "react";
import { Clock3 } from "lucide-react";
import { Text } from "@/components/ui/text";

const indiaTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function subscribe(update: () => void) {
  const interval = window.setInterval(update, 1000);
  return () => window.clearInterval(interval);
}

export function FooterClock() {
  const time = useSyncExternalStore(subscribe, () => indiaTime.format(new Date()), () => "");
  return (
    <Text className="inline-flex min-w-[6.5rem] items-center justify-end gap-2 text-xs font-medium tracking-wider text-muted-foreground tabular-nums sm:text-sm" aria-label={time ? `India time ${time}` : "India Standard Time"}>
      <Clock3 size={15} aria-hidden="true" />
      <span>IST {time}</span>
    </Text>
  );
}
