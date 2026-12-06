"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Send, TriangleAlert } from "lucide-react";
import { careerInterests, contact, profile } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "success" | "error";
type Fields = { name: string; email: string; message: string; company: string };

const MESSAGES: Record<string, string> = {
  not_configured: "The contact form isn't connected yet. Please reach out on LinkedIn instead.",
  rate_limited: "Too many messages in a short time. Please try again in a few minutes.",
  send_failed: "Your message couldn't be delivered. Please try again, or reach out on LinkedIn.",
  network: "Network error — please check your connection and try again.",
  validation: "Please fix the highlighted fields.",
};

function ContactCard({ href, icon, label, value, external = true }: { href: string; icon: React.ReactNode; label: string; value: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="spotlight group flex items-center gap-5 rounded-2xl hairline bg-surface/50 p-5 transition-colors duration-500 hover:border-line-strong"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/[0.05] text-ink transition-colors duration-500 group-hover:bg-signal group-hover:text-void">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="eyebrow block">{label}</span>
        <span className="mt-1 block truncate text-[0.98rem]">{value}</span>
      </span>
      <ArrowUpRight className="ml-auto size-5 shrink-0 text-ink-3 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" aria-hidden />
    </a>
  );
}

function Field({
  id,
  label,
  error,
  textarea,
  ...props
}: { id: string; label: string; error?: string; textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const cls = cn(
    "peer w-full rounded-2xl border bg-base/70 px-5 pb-3 pt-7 text-ink outline-none transition-colors duration-300 placeholder:text-transparent focus:border-signal/60 focus:bg-base",
    error ? "border-red-400/60" : "border-line",
  );
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={id} rows={5} placeholder={label} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn(cls, "resize-y")} {...props} />
      ) : (
        <input id={id} name={id} placeholder={label} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cls} {...props} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-2.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-3 transition-colors peer-focus:text-signal"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [copied, setCopied] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (fieldErrors[k]) setFieldErrors((fe) => ({ ...fe, [k]: undefined }));
  };

  const validate = () => {
    const fe: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) fe.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) fe.email = "Please enter a valid email address.";
    if (fields.message.trim().length < 10) fe.message = "Message should be at least 10 characters.";
    setFieldErrors(fe);
    return Object.keys(fe).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!validate()) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string> };
      if (res.ok && data.ok) {
        setStatus("success");
        setFields({ name: "", email: "", message: "", company: "" });
        return;
      }
      if (data.fields) setFieldErrors(data.fields);
      setError(MESSAGES[data.error ?? "send_failed"] ?? MESSAGES.send_failed);
      setStatus("error");
    } catch {
      setError(MESSAGES.network);
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_bottom,rgb(47_107_255/0.16),transparent_60%)]" />
      <div className="container-x relative">
        <SectionHeading id="contact-title" index="09" label="Contact" title="Let's build something" accent="meaningful." description={contact.text} />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div className="flex flex-col gap-4">
            {profile.email && (
              <Reveal>
                <div className="flex items-stretch gap-2">
                  <div className="flex-1">
                    <ContactCard href={`mailto:${profile.email}`} external={false} icon={<Mail className="size-5" aria-hidden />} label="Email" value={profile.email} />
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="grid w-14 place-items-center rounded-2xl hairline bg-surface/50 text-ink-2 transition-colors hover:text-ink"
                  >
                    {copied ? <Check className="size-4 text-signal" /> : <Copy className="size-4" />}
                  </button>
                </div>
              </Reveal>
            )}
            <Reveal delay={0.05}>
              <ContactCard href={profile.socials.linkedin} icon={<LinkedInIcon className="size-[1.1rem]" />} label="LinkedIn" value="in/mohamed-imran0603" />
            </Reveal>
            <Reveal delay={0.1}>
              <ContactCard href={profile.socials.github} icon={<GitHubIcon className="size-5" />} label="GitHub" value="MohamedImran0603" />
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex items-center gap-5 rounded-2xl hairline bg-surface/30 p-5">
                <span className="grid size-12 place-items-center rounded-full bg-white/[0.05]">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="eyebrow block">Location</span>
                  <span className="mt-1 block">{profile.location}</span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-8">
              <p className="eyebrow mb-4">Open to opportunities in</p>
              <ul className="flex flex-wrap gap-2">
                {careerInterests.map((c) => (
                  <li key={c} className="rounded-full bg-white/[0.04] px-3 py-1.5 text-sm text-ink-2">
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative rounded-[2rem] glass p-6 md:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {status === "success" ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <span className="grid size-16 place-items-center rounded-full bg-signal/15 text-signal ring-1 ring-signal/40">
                      <Check className="size-7" aria-hidden />
                    </span>
                    <h3 className="mt-6 text-3xl">Message sent.</h3>
                    <p className="mt-3 max-w-[22rem] text-ink-2">Thank you for reaching out — I&apos;ll get back to you as soon as I can.</p>
                    <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm text-signal underline-offset-4 hover:underline">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-4">
                    <h3 className="mb-2 text-2xl">Send a message</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="name" label="Your name" autoComplete="name" value={fields.name} onChange={set("name")} error={fieldErrors.name} maxLength={100} required />
                      <Field id="email" label="Email address" type="email" autoComplete="email" value={fields.email} onChange={set("email")} error={fieldErrors.email} maxLength={200} required />
                    </div>
                    <Field id="message" label="Message" textarea value={fields.message} onChange={set("message")} error={fieldErrors.message} maxLength={5000} required />
                    {/* Honeypot — hidden from people and assistive tech */}
                    <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" tabIndex={-1} autoComplete="off" value={fields.company} onChange={set("company")} />
                    </div>

                    <div aria-live="polite">
                      {status === "error" && error && (
                        <p className="flex items-start gap-2 rounded-xl bg-red-400/10 p-3 text-sm text-red-200">
                          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                          {error}
                        </p>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-ink-3">Your details are only used to reply to you.</p>
                      <Button
                        type="submit"
                        disabled={status === "sending"}
                        icon={status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                      >
                        {status === "sending" ? "Sending…" : "Send message"}
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
