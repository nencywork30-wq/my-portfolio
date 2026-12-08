"use client";

import { useRef, useState, type FormEvent } from "react";
import { Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActionLabel } from "@/components/ui/action-label";
import { Text } from "@/components/ui/text";
import { profile } from "@/data/portfolio";
import { contactLimits, readContactFields } from "@/lib/contact";

const fieldClass = "mt-2 w-full rounded-sm border border-border bg-background px-3.5 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary/70 focus:outline-none focus:ring-2 focus:ring-primary/45";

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
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false);
  const attempt = useRef<{ body: string; id: string } | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = readContactFields(Object.fromEntries(data));

    if (!fields) {
      setFeedback({ message: "Enter your name, email address and a message within the field limits.", error: true });
      return;
    }

    const body = JSON.stringify({ ...fields, website: data.get("website") });
    inFlight.current = true;
    setSending(true);
    setFeedback(undefined);

    try {
      if (attempt.current?.body !== body) {
        attempt.current = { body, id: crypto.randomUUID() };
      }
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.id },
        body,
      });
      if (result.status !== 204) throw new Error("Contact submission failed");
      form.reset();
      attempt.current = null;
      setFeedback({ message: "Thanks for reaching out. Your message was sent.", error: false });
    } catch {
      setFeedback({ message: "Your message couldn’t be sent. Try again or", error: true });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <form data-contact-form method="post" action="/api/contact" onSubmit={onSubmit} className="rounded-lg border border-border border-t-primary/60 bg-card p-5 sm:p-7 lg:p-8">
      <Text as="h3" className="text-2xl font-semibold tracking-[-.045em]">Send me a message</Text>
      <Text as="p" className="mt-2 mb-6 text-sm leading-6 text-muted-foreground">Tell me about the role, project, or idea you have in mind.</Text>
      <noscript>
        <style>{"[data-contact-form] :is(fieldset, button) { display: none }"}</style>
        <p className="text-sm">Send a message by <a className="underline" href={`mailto:${profile.email}`}>email</a>.</p>
      </noscript>
      <fieldset disabled={sending} className="min-w-0">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Text as="label" htmlFor="contact-name" className="text-sm font-medium">Name</Text>
            <input id="contact-name" name="name" autoComplete="name" required maxLength={contactLimits.name} className={fieldClass} />
          </div>
          <div>
            <Text as="label" htmlFor="contact-email" className="text-sm font-medium">Email</Text>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={contactLimits.email} className={fieldClass} />
          </div>
        </div>
        <div className="mt-4">
          <Text as="label" htmlFor="contact-message" className="text-sm font-medium">Message</Text>
          <textarea id="contact-message" name="message" required maxLength={contactLimits.message} rows={4} className={`${fieldClass} block min-h-28 resize-y`} />
        </div>
        <div hidden><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      </fieldset>
      <Button type="submit" disabled={sending} className="mt-5"><Mail size={16} aria-hidden="true" /><ActionLabel>{sending ? "Sending…" : "Send message"}</ActionLabel></Button>
      <Text as="p" role="status" className={`mt-3 min-h-5 text-sm leading-5 ${feedback?.error ? "text-destructive" : "text-muted-foreground"}`}>
        {sending ? "Sending your message…" : feedback?.message}
        {feedback?.error && <> <a href={`mailto:${profile.email}`} className="underline underline-offset-2">email me directly</a>.</>}
      </Text>
    </form>
  );
}
