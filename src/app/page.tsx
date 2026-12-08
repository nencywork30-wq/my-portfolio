import { ScrollProgress } from "@/components/animations/scroll-progress";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { ProfessionalContributions, } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Text } from "@/components/ui/text";
import { profile } from "@/data/portfolio";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { getSiteUrl } from "@/lib/site";

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: getSiteUrl()?.href,
    sameAs: [profile.linkedin, profile.github],
    address: { "@type": "PostalAddress", addressLocality: "Kalol", addressRegion: "Gujarat", addressCountry: "IN" },
  };

  return (
    <SmoothScrollProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-primary-foreground"><Text>Skip to content</Text></a>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ProfessionalContributions />
        <About />
        <ExperienceSection />
        <Skills />
        <Contact />
        {/* <Projects /> */}
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
    </SmoothScrollProvider>
  );
}
