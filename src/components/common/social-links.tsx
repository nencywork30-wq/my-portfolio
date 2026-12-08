import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

export function SocialLinks() {
  return (
    <div className="flex items-center gap-2.5">
      <Button asChild variant="icon">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} aria-hidden="true" /></a>
      </Button>
      <Button asChild variant="icon">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} aria-hidden="true" /></a>
      </Button>
      <Button asChild variant="icon">
        <a href={`mailto:${profile.email}`} aria-label="Email Nency Shah"><Mail size={16} aria-hidden="true" /></a>
      </Button>
    </div>
  );
}
