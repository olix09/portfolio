"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, Send, Loader2, ArrowUpRight, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { contactLinks, siteConfig } from "@/data/portfolio";
import { CONTACT_LIMITS } from "@/lib/contact";

const linkIcons = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
} as const;

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot field
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (errorMsg) setErrorMsg(null);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard.");
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email address.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      const msg = "Please fill in your name, email, and message.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await res.json().catch(() => null)) as {
        error?: string;
        message?: string;
      } | null;

      if (res.ok) {
        toast.success(payload?.message ?? "Message sent successfully!");
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
      } else {
        const msg = payload?.error ?? "Something went wrong. Please try again.";
        setErrorMsg(msg);
        toast.error(msg);
      }
    } catch {
      const msg = "Network error. Please try again.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full text-sm bg-[#0a0a0a] border border-white/[0.1] rounded-md px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 transition-colors";

  return (
    <section id="contact" className="py-24 lg:py-32 cv-auto">
      <div className="container mx-auto px-6 lg:px-16">
        <div
          data-reveal
          className="reveal grid lg:grid-cols-12 gap-6 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-neutral-400 tracking-widest uppercase mb-3">
              05 / Get In Touch
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Contact
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-neutral-400 leading-relaxed lg:text-right">
            Have a project in mind or want to collaborate? Send a message or
            reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 space-y-5 p-6 sm:p-8 border border-white/[0.08] bg-[#070707]"
          >
            {/* Hidden honeypot for automated spam bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="font-mono text-xs text-neutral-400 mb-2 block"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  maxLength={CONTACT_LIMITS.nameMax}
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="font-mono text-xs text-neutral-400 mb-2 block"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  maxLength={CONTACT_LIMITS.emailMax}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="font-mono text-xs text-neutral-400 mb-2 block"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                maxLength={CONTACT_LIMITS.subjectMax}
                value={form.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className={inputClass}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="message"
                  className="font-mono text-xs text-neutral-400"
                >
                  Message *
                </label>
                <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                  {form.message.length}/{CONTACT_LIMITS.messageMax}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                required
                maxLength={CONTACT_LIMITS.messageMax}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-mono text-red-400 border border-red-500/20 bg-red-500/5 px-3 py-2 rounded-md"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-2.5 rounded-md bg-white text-black hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send size={15} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>

          {/* Direct Links & Availability */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <p className="font-mono text-xs text-neutral-400 tracking-widest uppercase mb-4">
                Direct Channels
              </p>
              <div className="border-t border-white/[0.08]">
                {contactLinks.map((link) => {
                  const Icon = linkIcons[link.id];
                  if (link.id === "email") {
                    return (
                      <div
                        key={link.id}
                        className="flex items-center justify-between gap-3 py-4 border-b border-white/[0.08]"
                      >
                        <a
                          href={link.href ?? undefined}
                          className="flex items-center gap-3 text-sm text-neutral-200 hover:text-white transition-colors min-w-0"
                        >
                          <span className="w-9 h-9 border border-white/[0.1] bg-[#0a0a0a] flex items-center justify-center shrink-0">
                            <Icon size={15} className="text-neutral-300" />
                          </span>
                          <span className="truncate">{link.value}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-400 hover:text-white border border-white/[0.1] px-2.5 py-1.5 rounded-md transition-colors shrink-0"
                        >
                          {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                          <span>{copiedEmail ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                    );
                  }

                  if (!link.href) {
                    return (
                      <div
                        key={link.id}
                        className="flex items-center justify-between gap-3 py-4 border-b border-white/[0.08] text-sm text-neutral-500"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 border border-white/[0.06] bg-[#070707] flex items-center justify-center">
                            <Icon size={15} />
                          </span>
                          <span>{link.label}</span>
                        </div>
                        <span className="font-mono text-[11px]">Unlinked</span>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="flex items-center justify-between gap-3 py-4 border-b border-white/[0.08] text-sm text-neutral-300 hover:text-white transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 border border-white/[0.1] bg-[#0a0a0a] flex items-center justify-center group-hover:border-white/30 transition-colors">
                          <Icon size={15} className="text-neutral-300" />
                        </span>
                        <span>{link.value}</span>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="p-6 border border-white/[0.08] bg-[#080808]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 mb-2">
                Collaboration
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {siteConfig.availabilityNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
