"use client";

import { useRef, useState, type FormEvent } from "react";
import { Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActionLabel } from "@/components/ui/action-label";
import { Text } from "@/components/ui/text";
import { profile } from "@/data/portfolio";

const fieldClass = "mt-2 w-full rounded-sm border border-border bg-background px-3.5 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary/70 focus:outline-none focus:ring-2 focus:ring-primary/45";

const limits = { name: 100, email: 254, message: 1500 };

export function CopyEmail() {
  const [feedback, setFeedback] = useState("");
  const [copying, setCopying] = useState(false);
  async function copy() {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(profile.email);
      setFeedback("Email copied.");
    } catch {
      setFeedback("Couldn’t copy. Select the email address to copy it manually.");
    } finally {
      setCopying(false);
    }
  }

  return (
    <div>
      <Button type="button" variant="outline" onClick={copy} disabled={copying}><Copy size={15} aria-hidden="true" /><ActionLabel>{copying ? "Copying…" : "Copy email"}</ActionLabel></Button>
      <Text as="p" role="status" className="mt-2 min-h-5 text-sm text-current/80">{feedback}</Text>
    </div>
  );
}

export function ContactForm() {
  const [feedback, setFeedback] = useState<{ message: string; error: boolean }>();
  const draft = useRef<HTMLAnchorElement>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message || name.length > limits.name || email.length > limits.email || message.length > limits.message) {
      setFeedback({ message: "Enter your name, email address and a message within the field limits.", error: true });
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    if (!draft.current) return;
    draft.current.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    draft.current.click();
    setFeedback({ message: "Draft prepared. If your email app opened, review and send it there. You can also email me directly.", error: false });
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-border border-t-primary/60 bg-card p-5 sm:p-7 lg:p-8">
      <Text as="h3" className="text-2xl font-semibold tracking-[-.045em]">Send me a message</Text>
      <Text as="p" className="mt-2 mb-6 text-sm leading-6 text-muted-foreground">Direct form delivery is pending. You can open a draft in your email app.</Text>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Text as="label" htmlFor="contact-name" className="text-sm font-medium">Name</Text>
          <input id="contact-name" name="name" autoComplete="name" required maxLength={limits.name} className={fieldClass} />
        </div>
        <div>
          <Text as="label" htmlFor="contact-email" className="text-sm font-medium">Email</Text>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={limits.email} className={fieldClass} />
        </div>
      </div>
      <div className="mt-4">
        <Text as="label" htmlFor="contact-message" className="text-sm font-medium">Message</Text>
        <textarea id="contact-message" name="message" required maxLength={limits.message} rows={4} className={`${fieldClass} block min-h-28 resize-y`} />
      </div>
      <Button type="submit" className="mt-5"><Mail size={16} aria-hidden="true" /><ActionLabel>Open email draft</ActionLabel></Button>
      <a ref={draft} hidden aria-hidden="true" tabIndex={-1} />
      <Text as="p" role="status" className={`mt-3 min-h-5 text-sm leading-5 ${feedback?.error ? "text-destructive" : "text-muted-foreground"}`}>{feedback?.message}</Text>
    </form>
  );
}
