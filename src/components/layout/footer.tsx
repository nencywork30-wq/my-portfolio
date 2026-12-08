import { ArrowUpRight, Phone, Volume2, VolumeX } from "lucide-react";
import { footerWires, wirePath } from "@/data/footer-wires";
import { Container } from "@/components/common/container";
import { ActionLabel } from "@/components/ui/action-label";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { profile } from "@/data/portfolio";
import { FooterClock } from "./footer-clock";

const footerActionClass = "justify-between rounded-none border-b-border pr-2 text-foreground hover:border-b-primary";
const detailHeadingClass = "mb-2.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase";

export function Footer() {
  return (
    <footer data-footer-panel aria-label="Portfolio footer" className="group/footer relative isolate overflow-clip bg-background text-foreground">
      <Container className="max-w-[104rem] pt-12 sm:pt-20">
        <div data-footer-detail className="flex flex-wrap items-center justify-between gap-3">
          <Text as="p" className="text-xs font-semibold tracking-[.18em] text-primary uppercase">{profile.role}</Text>
          <FooterClock />
        </div>
        <div className="grid gap-8 border-b border-border pb-8 pt-8 sm:pb-12 sm:pt-14 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-14">
          <div data-footer-detail className="min-w-0">
            <Text as="h2" className="max-w-[11ch] text-[clamp(3.15rem,9.7vw,10rem)] leading-[.9] font-semibold tracking-[-.078em]">Have a project in mind?</Text>
            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-9">
              <Button asChild variant="quiet" className={footerActionClass}><a href="#contact"><ActionLabel>Discuss a project</ActionLabel><ArrowUpRight size={17} aria-hidden="true" /></a></Button>
              <Button asChild variant="quiet" className={footerActionClass}><a href={profile.phoneHref}><ActionLabel>Call Nency</ActionLabel><Phone size={16} aria-hidden="true" /></a></Button>
            </div>
          </div>
          <div data-footer-detail className="grid min-w-0 gap-5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-7">
            <div>
              <Text as="p" className={detailHeadingClass}>Business enquiries</Text>
              <address aria-label="Contact Nency" className="space-y-1 text-[clamp(.95rem,1.7vw,1.15rem)] not-italic [overflow-wrap:anywhere]">
                <p><a className="hover:text-primary hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
                <p><a className="hover:text-primary hover:underline" href={profile.phoneHref}>{profile.phone}</a></p>
              </address>
            </div>
            <div>
              <Text as="p" className={detailHeadingClass}>Profiles</Text>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[clamp(.95rem,1.7vw,1.15rem)]">
                <a className="hover:text-primary hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="hover:text-primary hover:underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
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
