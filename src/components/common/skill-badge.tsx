import type { ReactNode } from "react";
import { Text } from "@/components/ui/text";

interface SkillBadgeProps { children: ReactNode }

export function SkillBadge({ children }: SkillBadgeProps) {
  return <Text as="li" className="list-none rounded-full border border-border bg-background/40 px-2.5 py-1 text-sm text-secondary-foreground transition-colors hover:border-primary/50 hover:text-primary">{children}</Text>;
}
