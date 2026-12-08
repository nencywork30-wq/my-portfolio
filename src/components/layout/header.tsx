"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActionLabel } from "@/components/ui/action-label";
import { Text } from "@/components/ui/text";
import { Container } from "@/components/common/container";
import { navigation, profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";

export function Header() {
  const [current, setCurrent] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const elements = navigation.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    let pending = 0;
    function update() {
      setCurrent(elements.findLast((element) => element.getBoundingClientRect().top <= window.innerHeight * 0.34)?.id ?? "home");
      setScrolled(window.scrollY > 20);
      pending = 0;
    }
    function requestUpdate() {
      if (!pending) pending = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !menu.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.from(menu.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.42, ease: "power4.out" });
      gsap.from("[data-menu-item]", { opacity: 0, y: -12, duration: 0.45, delay: 0.08, stagger: 0.048, ease: "power3.out" });
    }, menu.current);
    return () => context.revert();
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-50 border-b border-border/70 bg-background transition-colors", scrolled && "bg-background/90 backdrop-blur-xl")}>
      <Container className="flex h-[4.5rem] items-center justify-between gap-5">
        <a href="#home" className="group group/control flex shrink-0 items-center gap-3 transition-[color,scale] hover:text-primary motion-safe:active:scale-95" onClick={() => setOpen(false)}>
          <Text className="grid size-9 place-items-center rounded-sm border border-primary/50 text-sm font-bold tracking-tight text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">{profile.initials}</Text>
          <span className="text-base font-semibold tracking-tight"><ActionLabel>{profile.name}</ActionLabel></span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined} className="group/nav group/control relative py-5 text-[.9375rem] font-medium text-muted-foreground transition-[color,scale] hover:text-primary aria-[current=location]:text-primary motion-safe:active:scale-95">
              <ActionLabel>{label}</ActionLabel>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-3 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover/nav:scale-x-100 group-aria-[current=location]/nav:scale-x-100" />
            </a>
          ))}
        </nav>
        <Button asChild variant="outline" className="hidden lg:inline-flex">
          <a href={profile.cv} download><Download size={15} aria-hidden="true" /><ActionLabel>Download CV</ActionLabel></a>
        </Button>
        <Button ref={toggle} type="button" variant="icon" className="lg:hidden" aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </Button>
      </Container>
      {open && (
        <nav ref={menu} id="mobile-navigation" aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-card shadow-xl lg:hidden">
          <Container className="grid gap-1 py-4">
            {navigation.map(({ id, label }) => (
              <a key={id} data-menu-item href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={() => setOpen(false)} className="group/control border-b border-border px-2 py-3 text-xl font-medium text-secondary-foreground transition-[color,background-color,scale] hover:bg-secondary hover:text-primary aria-[current=location]:text-primary motion-safe:active:scale-[.985]">
                <ActionLabel>{label}</ActionLabel>
              </a>
            ))}
            <Button asChild variant="outline" className="mt-3 w-fit">
              <a href={profile.cv} download onClick={() => setOpen(false)}><Download size={16} aria-hidden="true" /><ActionLabel>Download CV</ActionLabel></a>
            </Button>
          </Container>
        </nav>
      )}
    </header>
  );
}
