import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

interface TextProps extends ComponentPropsWithoutRef<"span"> {
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "li" | "strong" | "label";
  htmlFor?: string;
}

export function Text({ as: Tag = "span", className, ...props }: TextProps) {
  return <Tag className={cn(className)} {...props} />;
}
