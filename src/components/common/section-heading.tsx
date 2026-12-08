import { Text } from "@/components/ui/text";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  label: string;
  title: string;
  id: string;
  className?: string;
}

export function SectionHeading({ label, title, id, className }: SectionHeadingProps) {
  return (
    <div data-section-intro className={cn("@container", className)}>
      <Text as="p" className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[.18em] text-primary uppercase sm:mb-5 sm:text-sm" data-section-label>
        <span className="h-px w-7 shrink-0 origin-left bg-primary" aria-hidden="true" data-heading-line />
        {label}
      </Text>
      <div className="overflow-clip">
        <Text as="h2" id={id} data-section-title className="pb-[.12em] text-[length:min(clamp(2.8rem,7.2vw,8rem),var(--heading-fit,14cqi))] leading-[.91] font-semibold tracking-[-.078em] whitespace-nowrap">
          {title}
        </Text>
      </div>
    </div>
  );
}
