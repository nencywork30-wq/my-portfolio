import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Aperture, Download, Hand, Layers3, MapPin, RotateCcw } from "lucide-react";
import { AnimatedImage } from "@/components/animations/animated-image";
import { Container } from "@/components/common/container";
import { SocialLinks } from "@/components/common/social-links";
import { Button } from "@/components/ui/button";
import { ActionLabel } from "@/components/ui/action-label";
import { Text } from "@/components/ui/text";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const portraitSlices = [
  {
    id: "left",
    origin: "[transform-origin:16.67%_50%]",
    mask: "[clip-path:inset(0_66.45%_0_0_round_.45rem_0_0_.45rem)]",
    trim: "right-[66.45%] left-0",
  },
  {
    id: "center",
    origin: "[transform-origin:50%_50%]",
    mask: "[clip-path:inset(0_33.15%_0_33.15%)]",
    trim: "inset-x-[33.15%]",
  },
  {
    id: "right",
    origin: "[transform-origin:83.33%_50%]",
    mask: "[clip-path:inset(0_0_0_66.45%_round_0_.45rem_.45rem_0)]",
    trim: "left-[66.45%] right-0",
  },
];

const portraitSizes = "(min-width: 1024px) 42vw, 90vw";
const portraitClass = "object-cover object-[center_12%] brightness-[.88] saturate-[.68]";

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="group/hero overflow-clip border-b border-border/70">
      <Container className="pt-4 pb-5 sm:pt-6 sm:pb-7">
        <div data-portrait-stage className="@container relative isolate flex flex-col overflow-hidden rounded-[.75rem] border border-border bg-muted lg:min-h-[min(46rem,calc(100svh-7rem))] lg:rounded-2xl">
          <div data-hero-backdrop className="absolute -inset-[9%] -z-20">
            <Image src="/images/copper-studio.webp" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover object-[65%_50%]" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-background/95 via-background/52 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[41%] bg-linear-to-t from-background/95 via-background/55 to-transparent lg:h-[48%]" />
          <div className="relative z-20 order-2 flex flex-col items-start px-4 pb-6 sm:px-7 lg:order-1 lg:max-w-[57%] lg:px-10 lg:pt-[clamp(2.4rem,6.1vh,6rem)] lg:pb-8 xl:px-14">
            <Text as="p" data-hero-item className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[.14em] text-primary uppercase sm:text-base">
              <Aperture size={18} strokeWidth={1.6} aria-hidden="true" />{profile.role}
            </Text>
            <Text as="p" data-hero-item className="mt-3 max-w-[26ch] text-base leading-relaxed text-foreground/85 sm:text-xl lg:mt-5 lg:text-2xl">{profile.intro}</Text>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6" data-hero-item>
              <Button asChild className="min-h-11 sm:min-h-12"><a href="#projects"><ActionLabel>Explore my work</ActionLabel><ArrowUpRight size={17} aria-hidden="true" /></a></Button>
              <Button asChild variant="outline" className="min-h-11 sm:min-h-12">
                <a href={profile.cv} download><Download size={16} aria-hidden="true" /><ActionLabel>Download CV</ActionLabel></a>
              </Button>
            </div>
          </div>

          <div data-hero-float className="relative order-1 mx-4 mt-4 mb-5 aspect-[1.36] sm:mx-7 sm:mt-6 sm:mb-7 md:aspect-[1.6] lg:absolute lg:inset-y-[7%] lg:right-[5%] lg:left-[52%] lg:m-0 lg:aspect-auto">
            <div className="absolute inset-0 [perspective:1250px]">
              <div data-portrait-pivot className="absolute inset-0 [transform-style:preserve-3d]">
                <div className="absolute inset-0 overflow-hidden rounded-[.45rem] group-data-[motion-ready]/hero:opacity-0">
                  <AnimatedImage src="/images/nency-shah.jpg" alt="Portrait of Nency Shah" fill preload sizes={portraitSizes} className={portraitClass} />
                  <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background/68 via-transparent to-transparent" />
                </div>
                {portraitSlices.map(({ id, origin, mask, trim }) => (
                  <div key={id} data-portrait-plane aria-hidden="true" className={cn("pointer-events-none absolute inset-0 hidden [backface-visibility:hidden] group-data-[motion-ready]/hero:block", origin)}>
                    <div className={cn("absolute inset-0 overflow-hidden", mask)}>
                      <AnimatedImage src="/images/nency-shah.jpg" alt="" fill sizes={portraitSizes} loading="eager" className={portraitClass} />
                      <div className="absolute inset-0 bg-linear-to-t from-background/68 via-transparent to-transparent" />
                    </div>
                    <div data-plane-edge className={cn("absolute inset-y-0 border border-primary/75 opacity-0 shadow-[inset_0_0_1.5rem_var(--secondary)]", trim)} />
                  </div>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[.45rem]">
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background/68 via-transparent to-transparent" />
              <div className="absolute inset-[5%] rounded-[.25rem] border border-foreground/24" />
              <span data-hero-shutter className="absolute inset-y-0 left-0 z-10 hidden w-[calc(33.333%+1px)] origin-top bg-background group-data-[motion-ready]/hero:block" />
              <span data-hero-shutter className="absolute inset-y-0 left-[33.333%] z-10 hidden w-[calc(33.333%+1px)] origin-bottom bg-card group-data-[motion-ready]/hero:block" />
              <span data-hero-shutter className="absolute inset-y-0 right-0 z-10 hidden w-[33.333%] origin-top bg-background group-data-[motion-ready]/hero:block" />
            </div>
            <button type="button" data-hold-portrait aria-label="Hold to separate portrait" className="group/control absolute inset-0 z-20 hidden cursor-pointer touch-pan-y select-none focus-visible:outline-offset-[-4px] group-data-[motion-ready]/hero:block [-webkit-touch-callout:none]">
              <Text aria-hidden="true" className="absolute top-3 right-3 inline-flex items-center gap-2 rounded-sm border border-primary/55 bg-background/90 px-2.5 py-2 text-xs font-semibold text-primary transition-[background-color,color,scale] group-hover/control:bg-primary group-hover/control:text-primary-foreground motion-safe:group-active/control:scale-95 sm:top-4 sm:right-4">
                <Hand size={14} aria-hidden="true" /><ActionLabel>Hold to separate</ActionLabel>
              </Text>
            </button>
          </div>

          <div data-hero-masthead className="relative z-20 order-0 px-4 pt-6 sm:px-7 sm:pt-8 lg:order-3 lg:mt-auto lg:px-10 lg:pt-8 lg:pb-3 xl:px-14">
            <div className="overflow-clip">
              <Text as="h1" id="hero-title" data-hero-name className="pb-[.15em] text-[length:min(16.5cqi,17rem)] leading-[.83] font-bold tracking-[-.088em] whitespace-nowrap drop-shadow-[0_9px_22px_rgb(0_0_0/.35)] sm:text-[length:min(17.75cqi,17rem)] lg:text-[length:min(17.1cqi,17rem)]">
                Nency <Text className="text-primary">Shah</Text>
              </Text>
            </div>
            <div className="hidden h-px origin-left bg-linear-to-r from-primary/85 via-primary/40 to-transparent lg:block" aria-hidden="true" data-hero-line />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 sm:pt-5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <SocialLinks />
            <Text as="p" className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin size={16} aria-hidden="true" className="shrink-0 text-primary" />{profile.location}
            </Text>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button type="button" variant="quiet" data-inspect-portrait aria-pressed="false" className="hidden min-h-10 group-data-[motion-ready]/hero:inline-flex">
              <Layers3 size={15} aria-hidden="true" /><ActionLabel>Portrait layers</ActionLabel>
            </Button>
            <Button type="button" variant="quiet" data-replay-hero className="hidden min-h-10 group-data-[motion-ready]/hero:inline-flex">
              <RotateCcw size={15} aria-hidden="true" /><ActionLabel>Replay intro</ActionLabel>
            </Button>
            <Button asChild variant="quiet" className="min-h-10 text-primary">
              <a href="#contact"><ActionLabel>Contact me</ActionLabel><ArrowDownRight size={17} aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
