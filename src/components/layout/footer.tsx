import { ArrowUpRight, Github, Linkedin, Mail, Phone, Volume2, VolumeX, type LucideIcon } from "lucide-react";
import { footerWires, wirePath } from "@/data/footer-wires";
import { Container } from "@/components/common/container";
import { ActionLabel } from "@/components/ui/action-label";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { profile } from "@/data/portfolio";
import { FooterClock } from "./footer-clock";

const footerActionClass = "justify-between rounded-none border-b-border pr-2 text-foreground hover:border-b-primary";
const detailHeadingClass = "mb-2 px-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase";

function FooterDetailLink({ href, label, icon: Icon, external = false }: {
  href: string;
  label: string;
  icon: LucideIcon;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group/detail flex min-h-11 w-fit max-w-full items-center gap-2.5 rounded-md p-1.5 pr-2.5 text-foreground transition-colors duration-200 hover:bg-secondary/55 hover:text-primary focus-visible:bg-secondary/55 focus-visible:text-primary"
    >
      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-card text-primary transition-colors duration-200 group-hover/detail:border-primary group-hover/detail:bg-primary group-hover/detail:text-primary-foreground group-focus-visible/detail:border-primary group-focus-visible/detail:bg-primary group-focus-visible/detail:text-primary-foreground">
        <Icon size={16} strokeWidth={1.65} />
      </span>
      <span className={external ? "whitespace-nowrap" : "min-w-0 [overflow-wrap:anywhere]"}>{label}</span>
      {external && (
        <ArrowUpRight aria-hidden="true" size={14} className="shrink-0 text-muted-foreground transition-colors duration-200 group-hover/detail:text-primary group-focus-visible/detail:text-primary" />
      )}
    </a>
  );
}

export function Footer() {
  return (
    <footer data-footer-panel aria-label="Portfolio footer" className="group/footer relative isolate overflow-clip bg-background text-foreground">
      <Container className="@container/footer max-w-[104rem] pt-12 sm:pt-20">
        <div data-footer-detail className="flex flex-wrap items-center justify-between gap-3">
          <Text as="p" className="text-xs font-semibold tracking-[.18em] text-primary uppercase">{profile.role}</Text>
          <FooterClock />
        </div>
        <div className="grid gap-8 border-b border-border pt-8 pb-8 sm:pt-14 sm:pb-12 @min-[57rem]/footer:grid-cols-[minmax(0,1fr)_minmax(30rem,.88fr)] @min-[57rem]/footer:items-end @min-[68rem]/footer:gap-14">
          <div data-footer-detail className="min-w-0">
            <Text as="h2" className="max-w-[11ch] text-[clamp(3rem,10cqi,10rem)] leading-[.9] font-semibold tracking-[-.078em] text-balance">Have a project in mind?</Text>
            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-9">
              <Button asChild variant="quiet" className={footerActionClass}><a href="#contact"><ActionLabel>Discuss a project</ActionLabel><ArrowUpRight size={17} aria-hidden="true" /></a></Button>
              <Button asChild variant="quiet" className={footerActionClass}><a href={profile.phoneHref}><ActionLabel>Call Nency</ActionLabel><Phone size={16} aria-hidden="true" /></a></Button>
            </div>
          </div>
          <div data-footer-detail className="grid w-full min-w-0 max-w-xl gap-5 @min-[33rem]/footer:grid-cols-[minmax(0,1fr)_max-content] @min-[33rem]/footer:gap-7">
            <div>
              <Text as="p" className={detailHeadingClass}>Business enquiries</Text>
              <address aria-label="Contact Nency" className="grid gap-1 text-[clamp(.95rem,1.7vw,1.15rem)] not-italic">
                <FooterDetailLink href={`mailto:${profile.email}`} label={profile.email} icon={Mail} />
                <FooterDetailLink href={profile.phoneHref} label={profile.phone} icon={Phone} />
              </address>
            </div>
            <div>
              <Text as="p" className={detailHeadingClass}>Profiles</Text>
              <div className="grid gap-1 text-[clamp(.95rem,1.7vw,1.15rem)]">
                <FooterDetailLink href={profile.linkedin} label="LinkedIn" icon={Linkedin} external />
                <FooterDetailLink href={profile.github} label="GitHub" icon={Github} external />
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div data-footer-stage className="relative isolate overflow-hidden bg-background">
        <div aria-hidden="true" data-footer-haze className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_40%_100%,var(--accent),transparent_60%)] opacity-[.08]" />
        <canvas data-footer-fog aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[.44]" />
        <Container className="max-w-[110rem] px-4 py-6 sm:px-7 sm:py-9 lg:px-8 lg:py-12 2xl:px-10">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-3">
            <Text as="p" className="text-sm text-muted-foreground">© {new Date().getUTCFullYear()} {profile.name}</Text>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Text as="p" className="hidden text-xs font-medium text-muted-foreground group-data-[footer-ready]/footer:block sm:text-sm">Move across the letters or tap to play.</Text>
              <Button type="button" variant="outline" data-footer-sound aria-pressed="false" className="hidden min-h-9 gap-2 px-3 group-data-[footer-ready]/footer:inline-flex">
                <VolumeX size={15} className="group-aria-pressed/control:hidden" aria-hidden="true" />
                <Volume2 size={15} className="hidden group-aria-pressed/control:block" aria-hidden="true" />
                <ActionLabel>Footer sound</ActionLabel>
              </Button>
            </div>
          </div>
          <button type="button" data-footer-instrument disabled aria-label="Play the Nency wordmark" className="relative mt-1 block w-full cursor-pointer disabled:cursor-default sm:mt-2">
            <svg aria-hidden="true" viewBox="0 0 921 224" className="h-auto w-full overflow-visible">
              <defs>
                <linearGradient id="footer-wire-color" x1="0" x2="897" y1="38" y2="188" gradientUnits="userSpaceOnUse">
                  <stop stopColor="var(--foreground)" />
                  <stop offset="0.68" stopColor="var(--primary)" />
                  <stop offset="1" stopColor="var(--foreground)" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#footer-wire-color)" strokeWidth="1.25" strokeLinecap="round">
                {footerWires.map((wire, index) => <path key={index} data-footer-wire vectorEffect="non-scaling-stroke" d={wirePath(wire)} />)}
              </g>
              <g fill="none" stroke="transparent" strokeWidth="10" pointerEvents="stroke">
                {footerWires.map((wire, index) => <path key={index} data-wire-hit={index} d={wirePath(wire)} />)}
              </g>
            </svg>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_70%,var(--primary),transparent_70%)] opacity-[calc(var(--footer-wire-light,.25)*.07)] mix-blend-screen" />
          </button>
          <span className="sr-only">{profile.name}</span>
        </Container>
      </div>
    </footer>
  );
}
