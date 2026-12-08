import { Braces, Film, Layers3, PanelsTopLeft, PencilRuler, Terminal } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Text } from "@/components/ui/text";
import { skills } from "@/data/portfolio";

const icons = { code: Braces, layers: Layers3, design: PencilRuler, motion: Film, practice: PanelsTopLeft, tools: Terminal };

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="relative isolate overflow-clip border-y border-border/70 bg-muted py-16 sm:py-24 lg:py-28">
      <Container className="grid gap-7 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
        <SectionHeading label="Technical skills" title="My toolkit." id="skills-title" className="self-start lg:sticky lg:top-28" />
        <div data-section-body className="divide-y divide-border border-y border-border">
          {skills.map(({ key, title, items }) => {
            const Icon = icons[key];
            return (
              <article key={key} data-skill-card className="group relative isolate overflow-hidden py-5 transition-colors hover:text-primary sm:py-7">
                <div data-skill-sweep aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 origin-left bg-linear-to-r from-primary/15 via-primary/5 to-transparent" />
                <div className="flex items-center gap-3">
                  <Icon data-skill-icon size={25} strokeWidth={1.5} className="shrink-0 text-primary" aria-hidden="true" />
                  <Text as="h3" data-viewport-text="words" className="text-xl font-semibold tracking-tight sm:text-[1.7rem]">{title}</Text>
                </div>
                <ul data-skill-list className="mt-3 flex flex-wrap gap-x-4 gap-y-2.5">
                  {items.map((item) => <Text as="li" key={item} className="border-b border-border pb-1 text-sm font-medium text-muted-foreground sm:text-base">{item}</Text>)}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
