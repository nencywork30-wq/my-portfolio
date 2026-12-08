import { Asterisk } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Text } from "@/components/ui/text";
import { metrics, profile } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="relative isolate overflow-clip border-y border-border/70 bg-background py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_14%_80%,var(--secondary),transparent_55%)]" />
      <Container>
        <SectionHeading label="About me" title="From design to development." id="about-title" className="[--heading-fit:7.75cqi]" />
        <div data-section-body className="mt-4 grid items-start gap-6 border-t border-border pt-6 sm:mt-8 sm:pt-8 md:grid-cols-[1.18fr_.82fr] lg:gap-20">
          <div className="space-y-5">
            {profile.about.map((paragraph) => (
              <Text as="p" key={paragraph} data-viewport-text="lines" className="max-w-[41ch] text-lg leading-[1.52] text-muted-foreground sm:text-xl lg:text-2xl">{paragraph}</Text>
            ))}
          </div>
          <ul className="grid overflow-hidden border-y border-border md:border md:bg-muted/55">
            {metrics.map(({ value, label }) => (
              <li key={label} data-metric className="relative isolate grid min-h-23 grid-cols-[.6fr_1fr] items-center gap-4 overflow-hidden border-b border-border px-3 py-4 last:border-b-0 md:px-6">
                <Asterisk aria-hidden="true" data-metric-shape size={106} strokeWidth={0.5} className="absolute -z-10 -top-3 -right-6 text-primary/22" />
                <Text data-count={value} className="text-[clamp(2.6rem,6vw,5rem)] leading-none font-semibold tracking-[-.085em] text-primary tabular-nums">
                  <span className="sr-only">{value}</span>
                  <span aria-hidden="true" data-count-value>{value}</span>
                </Text>
                <Text className="max-w-[18ch] text-sm font-medium leading-snug text-muted-foreground sm:text-base">{label}</Text>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
