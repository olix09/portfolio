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
    website: "",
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
    "w-full text-sm bg-[#080808] border border-white/[0.1] rounded-lg px-3.5 py-2.5 text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 transition-colors";

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 lg:py-24 border-t border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-16">
        <div
          data-reveal
          className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-12"
        >
          <div>
            <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
              Get In Touch
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Contact
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 sm:text-right max-w-sm">
            Have a project or role in mind? Drop a quick message below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 space-y-4 p-5 sm:p-7 rounded-xl border border-white/[0.08] bg-[#0b0b0b]"
          >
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
                  className="text-xs text-neutral-400 mb-1.5 block"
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
                  className="text-xs text-neutral-400 mb-1.5 block"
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
                className="text-xs text-neutral-400 mb-1.5 block"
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
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="message"
                  className="text-xs text-neutral-400"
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
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-mono text-red-400 border border-red-500/20 bg-red-500/5 px-3 py-2 rounded-lg"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-medium px-6 py-2.5 min-h-[44px] rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

          {/* Direct Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-xl border border-white/[0.08] bg-[#0b0b0b] divide-y divide-white/[0.06]">
              {contactLinks
                .filter((l) => l.href !== null)
                .map((link) => {
                  const Icon = linkIcons[link.id];
                  if (link.id === "email") {
                    return (
                      <div
                        key={link.id}
                        className="flex items-center justify-between gap-3 p-4"
                      >
                        <a
                          href={link.href ?? undefined}
                          className="flex items-center gap-3 text-sm text-neutral-200 hover:text-white transition-colors min-w-0"
                        >
                          <span className="w-9 h-9 rounded-lg bg-[#141414] flex items-center justify-center shrink-0">
                            <Icon size={15} className="text-neutral-300" />
                          </span>
                          <span className="truncate">{link.value}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-300 hover:text-white border border-white/[0.1] px-2.5 py-1.5 min-h-[36px] rounded-lg transition-colors shrink-0"
                        >
                          {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                          <span>{copiedEmail ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={link.id}
                      href={link.href ?? undefined}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="flex items-center justify-between gap-3 p-4 text-sm text-neutral-300 hover:text-white transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-[#141414] flex items-center justify-center">
                          <Icon size={15} className="text-neutral-300" />
                        </span>
                        <span>{link.value}</span>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="text-neutral-500 group-hover:text-white transition-colors"
                      />
                    </a>
                  );
                })}
            </div>

            <div className="p-5 rounded-xl border border-white/[0.07] bg-[#0b0b0b]">
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                {siteConfig.availabilityNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
