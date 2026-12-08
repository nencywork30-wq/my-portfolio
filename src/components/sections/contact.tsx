import { ArrowUpRight, Github, Linkedin, Phone } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Text } from "@/components/ui/text";
import { ActionLabel } from "@/components/ui/action-label";
import { profile } from "@/data/portfolio";
import { ContactForm, CopyEmail } from "./contact-form";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative isolate overflow-clip bg-background py-16 text-foreground sm:py-24 lg:py-28">
      <div data-contact-orbit aria-hidden="true" className="pointer-events-none absolute -z-10 -top-[19%] -right-[9%] aspect-square w-[82%] rotate-[28deg] rounded-[30%] border-[2px] border-primary/20 shadow-[inset_0_0_100px_var(--secondary)]" />
      <Container>
        <SectionHeading label="Contact" title="Let’s work together." id="contact-title" className="[--heading-fit:10.7cqi]" />
        <div data-section-body className="mt-5 grid items-start gap-7 border-t border-border pt-6 sm:mt-8 sm:gap-10 sm:pt-9 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <address className="flex min-w-0 flex-col items-start gap-4 not-italic" data-reveal>
            <a className="group inline-flex max-w-full items-start gap-2 text-[clamp(1.18rem,2.85vw,2.65rem)] leading-tight font-semibold tracking-[-.055em] text-primary [overflow-wrap:anywhere] underline decoration-primary/45 underline-offset-[.22em] transition-[color,text-decoration-color,scale] hover:text-foreground hover:decoration-current motion-safe:active:scale-[.98]" href={`mailto:${profile.email}`}><Text>{profile.email}</Text><ArrowUpRight size={22} className="shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" /></a>
            <a className="group/control inline-flex items-center gap-2.5 text-base transition-[color,scale] hover:text-primary motion-safe:active:scale-95 sm:text-lg" href={profile.phoneHref}><Phone size={17} aria-hidden="true" /><ActionLabel>{profile.phone}</ActionLabel></a>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              <a className="group/control inline-flex min-h-11 items-center gap-2.5 text-base hover:text-primary sm:text-lg" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" /><ActionLabel>LinkedIn</ActionLabel></a>
              <a className="group/control inline-flex min-h-11 items-center gap-2.5 text-base hover:text-primary sm:text-lg" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /><ActionLabel>GitHub</ActionLabel></a>
            </div>
            <CopyEmail />
          </address>
          <div className="min-w-0 text-foreground" data-contact-card><ContactForm /></div>
        </div>
      </Container>
    </section>
  );
}
