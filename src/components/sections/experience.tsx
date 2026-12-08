import { ArrowDownRight, MapPin } from "lucide-react";
import { Container } from "@/components/common/container";
import { SkillBadge } from "@/components/common/skill-badge";
import { Text } from "@/components/ui/text";
import { experience, type Experience } from "@/data/portfolio";

function ExperienceRole({ item, index }: { item: Experience; index: number }) {
  const id = "experience-role-" + (index + 1);

  return (
    <li id={id} tabIndex={-1} data-experience-role className="border-t border-border last:border-b">
      <article aria-labelledby={id + "-title"} className="grid gap-6 py-7 sm:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] sm:gap-9 sm:py-10 lg:gap-16 lg:py-12">
        <header data-role-heading className="min-w-0">
          <Text as="p" className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-medium text-primary sm:text-base">
            <span>{item.dates}</span>
            <span className="inline-flex items-center gap-1.5 font-normal text-muted-foreground"><MapPin size={14} aria-hidden="true" />{item.location}</span>
          </Text>
          <Text as="h3" id={id + "-title"} className="text-[clamp(1.75rem,4.1vw,4.1rem)] leading-[.98] font-medium tracking-[-.069em] text-balance">{item.role}</Text>
          <Text as="p" className="mt-2.5 text-base text-primary sm:text-lg">{item.company}</Text>
        </header>
        <div data-role-details className="min-w-0 border-t border-border/65 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8 lg:pl-12">
          <ul className="list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-primary sm:text-base">
            {item.points.map((point) => <Text as="li" key={point} className="pl-0.5">{point}</Text>)}
          </ul>
          <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
            {item.tools.map((tool) => <SkillBadge key={tool}>{tool}</SkillBadge>)}
          </ul>
        </div>
      </article>
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className="bg-background py-14 text-foreground sm:py-20">
      <div data-experience-journey>
        <div data-experience-stage className="experience-stage">
          <Text as="p" className="experience-label flex items-center gap-2 font-mono text-xs tracking-[.18em] text-primary uppercase sm:text-sm">
            <span aria-hidden="true" className="h-px w-5 bg-primary" />Experience
          </Text>
          <canvas data-experience-ribbon className="experience-ribbon" aria-hidden="true" />
          <Text as="h2" id="experience-title" className="experience-title whitespace-nowrap text-[clamp(2.35rem,12vw,12rem)] leading-[.92] font-medium tracking-[-.089em]">
            Work history<span className="text-primary">.</span>
          </Text>
          <div className="experience-cues">
            {experience.map((item, index) => (
              <a href={"#experience-role-" + (index + 1)} key={item.company} data-experience-cue className="experience-cue group">
                <span data-experience-edge aria-hidden="true" className="experience-cue-edge" />
                <span className="min-w-0">
                  <span className="block text-[.68rem] font-medium text-primary sm:text-xs">{item.dates}</span>
                  <span className="mt-1.5 block text-[clamp(.95rem,2.15vw,1.85rem)] leading-[1.04] font-medium tracking-[-.045em] text-foreground">{item.role}</span>
                  <span className="mt-1 block text-xs leading-snug text-muted-foreground sm:text-sm">{item.company}</span>
                </span>
                <ArrowDownRight size={16} aria-hidden="true" className="shrink-0 text-primary motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            ))}
          </div>
          <div aria-hidden="true" className="experience-wipe">
            {Array.from({ length: 6 }, (_, index) => <span key={index} data-experience-stripe />)}
          </div>
          <div className="experience-stage-footer">
            <div aria-hidden="true" className="experience-meter relative h-px w-20 bg-border sm:w-32">
              <div data-experience-progress className="absolute inset-0 origin-left bg-primary [transform:scaleX(0)]" />
              <div data-experience-marker className="absolute left-0 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            </div>
            <a href="#experience-roles" className="inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground hover:text-primary">
              View work history <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <Container id="experience-roles" tabIndex={-1} className="max-w-[104rem] pt-7 sm:pt-12">
        <ol aria-label="Work history roles">
          {experience.map((item, index) => <ExperienceRole key={item.company} item={item} index={index} />)}
        </ol>
      </Container>
    </section>
  );
}
