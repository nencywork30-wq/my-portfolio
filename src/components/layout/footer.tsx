import { ArrowUp, ArrowUpRight, Volume2 } from "lucide-react";
import { footerWires, wirePath } from "@/data/footer-wires";
import { Container } from "@/components/common/container";
import { SocialLinks } from "@/components/common/social-links";
import { ActionLabel } from "@/components/ui/action-label";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer aria-label="Portfolio footer" className="overflow-clip border-t border-border bg-background text-foreground">
      <Container>
        <div data-footer-panel className="group/footer relative isolate mt-6 overflow-hidden rounded-lg border border-border bg-muted px-3 py-5 sm:mt-9 sm:px-6 sm:py-7">
          <div aria-hidden="true" data-footer-haze className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_28%_105%,var(--accent),transparent_54%),radial-gradient(ellipse_at_80%_38%,var(--secondary),transparent_56%)] opacity-[.37]" />
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <Text className="text-xs font-semibold tracking-[.18em] text-primary uppercase sm:text-sm">{profile.role}</Text>
            <Button type="button" variant="quiet" data-footer-sound aria-pressed="false" aria-label="Footer sound" className="hidden min-h-9 group-data-[footer-ready]/footer:inline-flex">
              <Volume2 size={16} aria-hidden="true" /><ActionLabel>Sound</ActionLabel>
            </Button>
          </div>
          <button type="button" data-footer-instrument disabled aria-label="Play the Nency wordmark" className="relative mt-4 block w-full cursor-pointer disabled:cursor-default sm:mt-3">
            <svg aria-hidden="true" viewBox="0 0 921 224" className="h-auto w-full overflow-visible">
              <defs>
                <linearGradient id="footer-wire-color" x1="0" x2="897" y1="38" y2="188" gradientUnits="userSpaceOnUse">
                  <stop stopColor="var(--foreground)" />
                  <stop offset="1" stopColor="var(--primary)" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#footer-wire-color)" strokeWidth="1.45" strokeLinecap="round">
                {footerWires.map((wire, index) => <path key={index} data-footer-wire vectorEffect="non-scaling-stroke" d={wirePath(wire)} />)}
              </g>
              <g fill="none" stroke="transparent" strokeWidth="26" pointerEvents="stroke">
                {footerWires.map((wire, index) => <path key={index} data-wire-hit={index} d={wirePath(wire)} />)}
              </g>
            </svg>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_70%,var(--primary),transparent_70%)] opacity-[calc(var(--footer-wire-light,.25)*.18)] mix-blend-screen" />
          </button>
          <Text as="p" className="mt-1 hidden pl-1 text-sm text-muted-foreground group-data-[footer-ready]/footer:block">Brush across the letters or tap to play.</Text>
          <span className="sr-only">{profile.name}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 sm:py-7">
          <Text as="p" className="text-sm text-muted-foreground">© {new Date().getUTCFullYear()} {profile.name}</Text>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <SocialLinks />
            <Button asChild variant="quiet">
              <a href="#contact"><ActionLabel>Contact</ActionLabel><ArrowUpRight size={15} aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="icon"><a href="#home" aria-label="Back to top"><ArrowUp size={17} aria-hidden="true" /></a></Button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
