import Image from "next/image";
import { Github, Linkedin, ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { HeroCrosshair } from "./MotionPrimitives";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 border-b border-white/[0.06] bg-arch-dots overflow-hidden"
    >
      {/* Subtle monochrome coordinate crosshair on desktop */}
      <HeroCrosshair />

      {/* Center architectural hairline */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-0 bottom-0 left-[58.3333%] w-px bg-white/[0.05] pointer-events-none"
      />

      <div className="container mx-auto px-6 lg:px-16 w-full relative z-10">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left asymmetric column (7/12) - Instant LCP, zero opacity:0 gate */}
          <div className="md:col-span-7 hero-settle">
            <div className="flex items-center gap-3 mb-6 font-mono text-xs tracking-widest uppercase text-neutral-400">
              <span className="tabular-nums text-white/70">00</span>
              <span aria-hidden="true" className="w-6 h-px bg-white/20" />
              <span>{siteConfig.role}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.03] text-white mb-6">
              {siteConfig.firstName}{" "}
              <span className="text-white/35">{siteConfig.lastName}</span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl mb-10">
              {siteConfig.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium px-6 py-2.5 rounded-md bg-white text-black hover:bg-neutral-200 transition-colors group"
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
                  className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-md border border-white/[0.14] text-neutral-200 hover:border-white/35 hover:text-white transition-colors"
                >
                  <FileText size={15} />
                  Download CV
                </a>
              ) : (
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-md border border-white/[0.14] text-neutral-300 hover:border-white/35 hover:text-white transition-colors"
                >
                  How I Work
                </a>
              )}
            </div>

            {/* Social & quick specs strip */}
            <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/[0.08]">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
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
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              )}

              <span className="font-mono text-xs text-neutral-500">
                {siteConfig.location} · Next.js · TypeScript · PostgreSQL
              </span>
            </div>
          </div>

          {/* Right asymmetric column (5/12) - Architectural Portrait Frame */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative p-3 border border-white/[0.1] bg-[#0a0a0a]">
              {/* Corner registration marks */}
              <span
                aria-hidden="true"
                className="absolute -top-px -left-px w-3 h-3 border-t border-l border-white/50"
              />
              <span
                aria-hidden="true"
                className="absolute -top-px -right-px w-3 h-3 border-t border-r border-white/50"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -left-px w-3 h-3 border-b border-l border-white/50"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px w-3 h-3 border-b border-r border-white/50"
              />

              <div className="relative w-60 h-72 sm:w-68 sm:h-84 lg:w-80 lg:h-[26rem] overflow-hidden bg-[#111111]">
                <Image
                  src={siteConfig.profileImage}
                  alt={`${siteConfig.name} portrait`}
                  fill
                  sizes="(max-width: 640px) 240px, (max-width: 1024px) 272px, 320px"
                  quality={85}
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  priority
                />
              </div>

              <div className="flex items-center justify-between pt-3 px-1 font-mono text-[10px] tracking-widest uppercase text-neutral-400">
                <span>{siteConfig.name}</span>
                <span className="tabular-nums text-neutral-500">01 / PROFILE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible scroll cue */}
      <a
        href="#services"
        aria-label="Scroll to Services section"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-6 lg:left-16 font-mono text-[11px] uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
      >
        <ArrowDown size={13} />
        <span>Scroll</span>
      </a>
    </section>
  );
}
