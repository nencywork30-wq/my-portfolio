import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { SkillBadge } from "@/components/common/skill-badge";
import { Text } from "@/components/ui/text";
import { profile, work, type Work } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import portfolioPreview from "../../../public/images/portfolio-preview.webp";

interface ProjectCardProps { item: Work; reverse: boolean }

const surfaces = {
  dashboard: "bg-[radial-gradient(ellipse_at_22%_88%,#473029,var(--card)_66%)]",
  library: "bg-[radial-gradient(ellipse_at_62%_70%,#55332a,var(--card)_70%)]",
  responsive: "bg-[radial-gradient(ellipse_at_75%_29%,#46312c,var(--card)_68%)]",
};

function ProjectVisual({ visual }: Pick<Work, "visual">) {
  return (
    <div aria-hidden="true" data-project-visual className={cn("relative isolate grid aspect-[1.65] place-items-center overflow-hidden rounded-lg border border-border text-primary xl:aspect-[1.72]", surfaces[visual])}>
      <div data-project-ring className="absolute inset-0 bg-[linear-gradient(90deg,currentColor_1px,transparent_1px),linear-gradient(0deg,currentColor_1px,transparent_1px)] bg-[size:2.25rem_2.25rem] opacity-[.105]" />
      <div className="absolute inset-3 border border-primary/18 sm:inset-5" />
      <div data-project-track className="absolute top-3.5 left-3.5 h-px w-[calc(100%-1.75rem)] origin-left bg-primary/80 sm:top-5.5 sm:left-5.5 sm:w-[calc(100%-2.75rem)]" />
      <div data-project-art className="relative flex h-[69%] w-[74%] items-center justify-center drop-shadow-[0_22px_20px_rgb(0_0_0/.32)]">
        {visual === "dashboard" && (
          <div className="grid h-full w-full grid-cols-[.28fr_1fr] gap-1.5 overflow-hidden rounded-xl border border-primary/25 bg-card p-2.5 shadow-[0_0_2.25rem_-1rem_var(--accent)] sm:gap-2 sm:p-3">
            <div data-assemble className="space-y-2 rounded-md border border-border bg-background/50 p-2 sm:space-y-3">
              <div className="h-2 w-2 rounded-full bg-primary" />
              {["w-4/5", "w-2/3", "w-11/12", "w-3/5"].map((width) => <div key={width} className={`h-1 rounded-full bg-primary/20 ${width}`} />)}
            </div>
            <div className="grid min-h-0 grid-rows-[.21fr_1fr] gap-2">
              <div className="grid grid-cols-3 gap-1.5">{[0, 1, 2].map((index) => <div key={index} className="rounded border border-primary/25 bg-primary/10" />)}</div>
              <div className="flex min-h-0 items-end gap-2 rounded-md border border-border p-2 sm:gap-3 sm:p-3">
                {["h-[30%]", "h-[50%]", "h-[41%]", "h-[70%]", "h-[60%]", "h-[85%]"].map((height) => <div key={height} data-chart-bar className={`flex-1 origin-bottom rounded-t-sm bg-linear-to-t from-accent/20 to-primary/90 ${height}`} />)}
              </div>
            </div>
          </div>
        )}
        {visual === "library" && (
          <div className="relative h-full w-[73%]">
            <div data-assemble className="absolute inset-x-0 top-0 h-2/3 -rotate-12 rounded-xl border border-primary/40 bg-secondary shadow-lg" />
            <div data-assemble className="absolute inset-x-0 top-[12%] h-2/3 rotate-9 rounded-xl border border-primary/35 bg-card shadow-lg" />
            <div data-assemble className="absolute inset-x-0 bottom-[3%] grid h-2/3 grid-cols-5 grid-rows-2 items-center gap-1.5 rounded-xl border border-primary/65 bg-card px-3.5 py-2 shadow-[0_0_2.5rem_-1rem_var(--accent)] sm:gap-2 sm:px-5 sm:py-3">
              <div className="col-span-3 h-1/2 rounded-full bg-primary/85" /><div className="col-span-2 h-1/2 rounded-full border border-primary/55" />
              <div className="h-[68%] rounded-md bg-accent/65" /><div className="h-[68%] rounded-md bg-primary/35" /><div className="h-[68%] rounded-md bg-primary/20" /><div className="h-[68%] rounded-md border border-border" /><div className="h-[68%] rounded-md border border-primary/30" />
            </div>
          </div>
        )}
        {visual === "responsive" && (
          <div className="relative h-full w-full">
            <div data-assemble className="absolute inset-y-[3%] left-0 w-[85%] rounded-xl border border-primary/40 bg-card p-2.5 sm:p-3">
              <div className="mb-2 flex gap-1"><i className="size-1.5 rounded-full bg-primary/70" /><i className="size-1.5 rounded-full bg-primary/40" /><i className="size-1.5 rounded-full bg-primary/20" /></div>
              <div className="h-[38%] rounded-md bg-linear-to-br from-primary/30 via-accent/25 to-secondary" />
              <div className="mt-2 grid h-[29%] grid-cols-3 gap-1.5">{[0, 1, 2].map((index) => <i key={index} className="rounded border border-border bg-secondary" />)}</div>
            </div>
            <div data-assemble className="absolute right-0 -bottom-[3%] flex h-[83%] w-[29%] flex-col gap-1.5 rounded-xl border border-primary/65 bg-card p-2 shadow-xl sm:gap-2">
              <i className="mx-auto h-1 w-1/3 rounded-full bg-primary/40" /><i className="h-1/3 rounded-sm bg-primary/30" /><i className="h-1/5 rounded-sm bg-secondary" /><i className="h-1/5 rounded-sm bg-secondary" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ item, reverse }: ProjectCardProps) {
  return (
    <article data-project-scene className={cn("group grid min-w-0 gap-5 border-t border-border py-6 sm:py-8 lg:items-center lg:gap-12 lg:py-10 xl:gap-20", reverse ? "lg:grid-cols-[.78fr_1.22fr] lg:[&>figure]:order-2" : "lg:grid-cols-[1.22fr_.78fr]")}>
      <figure className="min-w-0">
        <ProjectVisual visual={item.visual} />
        <figcaption className="mt-2 text-xs text-muted-foreground">Illustration</figcaption>
      </figure>
      <div data-project-copy className="min-w-0 lg:py-5">
        <Text as="p" className="mb-2 text-sm font-semibold tracking-wider text-primary uppercase">{item.company}</Text>
        <Text as="h3" className="text-[clamp(1.7rem,4vw,4.2rem)] leading-[1.02] font-semibold tracking-[-.068em]">{item.title}</Text>
        <Text as="p" className="mt-3 max-w-[54ch] leading-7 text-muted-foreground">{item.description}</Text>
        <Text as="p" className="mt-3 mb-5 max-w-[54ch] border-l border-primary/60 pl-3 text-sm leading-6 text-foreground">{item.outcome}</Text>
        <ul aria-label="Technology stack" className="mt-auto flex flex-wrap gap-2">
          {item.stack.map((technology) => <SkillBadge key={technology}>{technology}</SkillBadge>)}
        </ul>
      </div>
    </article>
  );
}

function PortfolioCaseStudy() {
  return (
    <article className="grid gap-6 rounded-lg border border-border bg-card p-4 sm:p-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-9 xl:p-8">
      <Image
        src={portfolioPreview}
        alt="Desktop preview of Nency Shah’s portfolio with its copper backdrop, portrait and oversized name"
        sizes="(min-width: 1536px) 760px, (min-width: 1024px) 52vw, 92vw"
        className="h-auto w-full rounded-md border border-border"
      />
      <div>
        <Text as="p" className="text-xs font-semibold tracking-wider text-primary uppercase">Personal project</Text>
        <Text as="h3" className="mt-2 text-[clamp(1.8rem,4vw,3.75rem)] leading-none font-semibold tracking-[-.065em]">Nency Shah Portfolio</Text>
        <Text as="p" className="mt-4 max-w-[55ch] leading-7 text-muted-foreground">A portfolio that gives recruiters quick access to work, experience, and the CV while demonstrating interactive frontend development.</Text>
        <Text as="p" className="mt-3 max-w-[55ch] leading-7 text-muted-foreground">The portrait and scroll animations adapt to input and motion preferences. On touch devices the page uses native scrolling, and the portrait has a keyboard control.</Text>
        <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
          {["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Lenis"].map((technology) => <SkillBadge key={technology}>{technology}</SkillBadge>)}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild variant="outline"><a href="#home">Explore the live site <ArrowUpRight size={15} aria-hidden="true" /></a></Button>
          <Button asChild variant="quiet"><a href={profile.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15} aria-hidden="true" /></a></Button>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="selected-work" tabIndex={-1} aria-labelledby="projects-title" className="overflow-clip bg-background py-16 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading label="Portfolio" title="Selected work." id="projects-title" />
        <div className="mt-5 sm:mt-8">
          <PortfolioCaseStudy />
        </div>
      </Container>
    </section>
  );
}

export function ProfessionalContributions() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="contributions-title" className="overflow-clip bg-background py-16 sm:py-24 lg:py-28">
      <Container>
        <h2 id="contributions-title" className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl">Professional contributions</h2>
        <div data-section-body className="border-b border-border">
          {work.map((item, index) => <ProjectCard key={item.title} item={item} reverse={index % 2 === 1} />)}
        </div>
      </Container>
    </section>
  );
}
