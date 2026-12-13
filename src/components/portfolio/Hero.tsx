import Image from "next/image";
import { Github, Linkedin, ArrowUpRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[84dvh] lg:py-20"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-16 w-full">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait - borderless & casual; sits cleanly up top on mobile */}
          <div className="md:col-span-5 md:order-last flex justify-start md:justify-end">
            <div className="relative w-32 h-40 sm:w-52 sm:h-64 lg:w-76 lg:h-[24rem] rounded-2xl overflow-hidden bg-[#0e0e0e]">
              <Image
                src={siteConfig.profileImage}
                alt={`${siteConfig.name} portrait`}
                fill
                sizes="(max-width: 640px) 128px, (max-width: 1024px) 208px, 304px"
                quality={85}
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                priority
              />
            </div>
          </div>

          {/* Left Copy - Instant LCP, zero opacity:0 gate */}
          <div className="md:col-span-7 hero-settle">
            <p className="text-sm text-neutral-400 mb-3">
              Hey, I&apos;m {siteConfig.name} · {siteConfig.role}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white mb-4 sm:mb-5">
              Building fast, clean{" "}
              <span className="text-white/40">web &amp; SaaS products.</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl mb-7">
              {siteConfig.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 text-sm font-medium px-5 py-2.5 min-h-[44px] rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors group"
              >
                Let&apos;s Talk
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              {siteConfig.resumeUrl ? (
                <a
                  href={siteConfig.resumeUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium px-5 py-2.5 min-h-[44px] rounded-lg bg-[#111111] border border-white/[0.1] text-neutral-200 hover:border-white/30 hover:text-white transition-colors"
                >
                  <FileText size={15} />
                  Download CV
                </a>
              ) : (
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium px-5 py-2.5 min-h-[44px] rounded-lg bg-[#111111] border border-white/[0.1] text-neutral-200 hover:border-white/30 hover:text-white transition-colors"
                >
                  View Work
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-5 mt-7 pt-5 border-t border-white/[0.06]">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={15} />
                <span>github.com/olix09</span>
              </a>

              {siteConfig.linkedinUrl && (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
              )}

              <span className="text-xs text-neutral-500">
                {siteConfig.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
