"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Mail, Send, Loader2, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        toast.success("Message sent successfully!");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /*
    PLACEHOLDER: Contact Links
    ===========================
    Update the array below with your real contact information:
    - Email: Replace "hello@example.com" with your actual email
    - LinkedIn: Replace href="#" with your LinkedIn profile URL
    - GitHub: Already set to https://github.com/olix09
    - To add/remove links, simply add or remove objects from the array.
  */
  const contactLinks = [
    { icon: Mail, label: "hello@example.com", href: "mailto:hello@example.com" }, // PLACEHOLDER: Replace with your email
    { icon: Github, label: "github.com/olix09", href: "https://github.com/olix09", external: true },
    { icon: Linkedin, label: "LinkedIn", href: "#" }, // PLACEHOLDER: Replace with your LinkedIn URL, e.g. "https://linkedin.com/in/oli-alemayehu"
  ];

  const inputClass = (name: string) =>
    `w-full text-sm bg-white/[0.03] border rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none transition-all duration-300 ${
      focused === name
        ? "border-white/25 bg-white/[0.05] shadow-[0_0_20px_rgba(255,255,255,0.03)]"
        : "border-white/[0.08] hover:border-white/[0.15]"
    }`;

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-sm text-white/30 tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Contact
          </h2>
          <p className="text-sm text-white/40 mt-4 max-w-md">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/*
            CONTACT FORM BACKEND
            =========================
            The form currently POSTs to /api/contact (see src/app/api/contact/route.ts).
            Right now it only logs to the console.

            To make it actually send emails, choose one of these approaches:

            Option A — Email service (e.g., Resend, SendGrid):
              1. Install the service SDK: `bun add resend`
              2. Add your API key to .env: RESEND_API_KEY=re_xxxxx
              3. In /src/app/api/contact/route.ts, replace the console.log with:
                 const resend = new Resend(process.env.RESEND_API_KEY);
                 await resend.emails.send({ from, to, subject, html });

            Option B — Save to database:
              1. Add a ContactMessage model to prisma/schema.prisma
              2. Run `bun run db:push`
              3. In the API route, use `await db.contactMessage.create({ data: { name, email, subject, message } })`

            Option C — Third-party form service (e.g., Formspree, Getform):
              1. Sign up and get a form endpoint URL
              2. Replace the fetch URL in handleSubmit with that endpoint
          */}
          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="text-xs text-white/40 mb-1.5 block"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  placeholder="Your name"
                  className={inputClass("name")}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="text-xs text-white/40 mb-1.5 block"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="your@email.com"
                  className={inputClass("email")}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="text-xs text-white/40 mb-1.5 block"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                onFocus={() => setFocused("subject")}
                onBlur={() => setFocused(null)}
                placeholder="What's this about?"
                className={inputClass("subject")}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="text-xs text-white/40 mb-1.5 block"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                placeholder="Tell me about your project..."
                rows={5}
                className={`${inputClass("message")} resize-none`}
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-2.5 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:y-0"
            >
              {loading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={14} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <p className="text-xs text-white/30 tracking-widest uppercase mb-4">
                Direct Links
              </p>
              <div className="space-y-3">
                {contactLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors group"
                    >
                      <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:border-white/20 group-hover:bg-white/[0.08] transition-all duration-300">
                        <Icon size={16} className="text-white/40 group-hover:text-white/70 transition-colors duration-300" />
                      </span>
                      <span className="flex-1">{link.label}</span>
                      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.12] transition-all duration-300"
            >
              <p className="text-sm text-white/60 leading-relaxed">
                I&apos;m currently open to new opportunities and collaborations.
                Whether you have a project idea or just want to say hi, feel
                free to reach out!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
