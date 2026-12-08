import { MapPin } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { SkillBadge } from "@/components/common/skill-badge";
import { Text } from "@/components/ui/text";
import { experience, type Experience } from "@/data/portfolio";

interface ExperienceCardProps { item: Experience }

function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <li data-job className="group relative pl-5 sm:pl-8 lg:pl-10">
      <span aria-hidden="true" className="absolute top-10 left-0 z-10 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-background transition-colors group-data-[current]:bg-primary" />
      <article data-job-card className="grid gap-5 border-y border-transparent border-b-border px-2 py-6 transition-[border-color,background-color,translate] duration-300 hover:border-y-primary/40 hover:bg-muted group-data-[current]:border-b-primary/50 sm:px-5 sm:py-7 lg:grid-cols-[.5fr_1fr] lg:gap-10 lg:p-8 motion-safe:hover:translate-x-1">
        <div>
          <Text as="p" className="text-base font-semibold tracking-tight text-primary sm:text-lg">{item.dates}</Text>
          <Text as="p" className="mt-1.5 flex items-center gap-1.5 text-base text-muted-foreground"><MapPin size={15} aria-hidden="true" />{item.location}</Text>
        </div>
        <div>
          <Text as="h3" data-viewport-text="words" className="text-2xl font-semibold tracking-[-.05em] sm:text-3xl lg:text-4xl">{item.role}</Text>
          <Text as="p" className="mt-2 font-medium text-muted-foreground">{item.company}</Text>
          <ul className="mt-5 list-outside list-disc space-y-2.5 pl-5 text-muted-foreground marker:text-primary/75">
            {item.points.map((point) => <Text as="li" key={point} className="pl-0.5 leading-7">{point}</Text>)}
          </ul>
          <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
            {item.tools.map((tool) => <SkillBadge key={tool}>{tool}</SkillBadge>)}
          </ul>
        </div>
      </article>
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className="overflow-clip bg-background py-16 text-foreground sm:py-24 lg:py-28">
      <Container>
        <SectionHeading label="Experience" title="Work history." id="experience-title" />
        <div data-section-body className="relative mt-8 ml-1.5 max-w-[74rem] sm:mt-12 lg:ml-auto">
          <div aria-hidden="true" data-timeline className="pointer-events-none absolute top-10 bottom-8 left-0 w-px -translate-x-1/2 bg-border">
            <div data-timeline-fill className="absolute inset-0 origin-top bg-primary" />
            <div data-timeline-ball className="absolute top-0 left-1/2 z-20 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary opacity-0 shadow-[0_0_15px_var(--accent),0_0_0_3px_var(--accent)]" />
          </div>
          <ol className="grid gap-3 sm:gap-5">{experience.map((item) => <ExperienceCard key={item.company} item={item} />)}</ol>
        </div>
      </Container>
    </section>
  );
}
