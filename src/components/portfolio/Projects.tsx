"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Github, ExternalLink, Maximize2, X, ArrowRight, Lock } from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";

function ProjectSchematic({ variant }: { variant: ProjectItem["schematic"] }) {
  if (variant === "erp") {
    return (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-full text-white/25 group-hover:text-white/40 transition-colors duration-300"
        fill="none"
        aria-hidden="true"
      >
        <rect x="24" y="24" width="352" height="172" stroke="currentColor" strokeWidth="1" />
        <line x1="92" y1="24" x2="92" y2="196" stroke="currentColor" strokeWidth="1" />
        <line x1="92" y1="56" x2="376" y2="56" stroke="currentColor" strokeWidth="1" />
        <rect x="38" y="38" width="40" height="8" stroke="currentColor" strokeWidth="1" />
        <rect x="38" y="64" width="40" height="8" stroke="currentColor" strokeWidth="1" />
        <rect x="38" y="82" width="40" height="8" stroke="currentColor" strokeWidth="1" />
        <rect x="108" y="72" width="76" height="44" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
        <rect x="196" y="72" width="76" height="44" stroke="currentColor" strokeWidth="1" />
        <rect x="284" y="72" width="76" height="44" stroke="currentColor" strokeWidth="1" />
        <rect x="108" y="128" width="252" height="52" stroke="currentColor" strokeWidth="1" />
        <line x1="108" y1="146" x2="360" y2="146" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === "saas") {
    return (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-full text-white/25 group-hover:text-white/40 transition-colors duration-300"
        fill="none"
        aria-hidden="true"
      >
        <rect x="24" y="24" width="352" height="172" stroke="currentColor" strokeWidth="1" />
        <rect x="44" y="76" width="84" height="68" stroke="currentColor" strokeWidth="1" />
        <rect x="158" y="54" width="84" height="48" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
        <rect x="158" y="118" width="84" height="48" stroke="currentColor" strokeWidth="1" />
        <rect x="272" y="76" width="84" height="68" stroke="currentColor" strokeWidth="1" />
        <path d="M128 110 H144 V78 H158" stroke="currentColor" strokeWidth="1" />
        <path d="M144 110 V142 H158" stroke="currentColor" strokeWidth="1" />
        <path d="M242 78 H258 V110 H272" stroke="currentColor" strokeWidth="1" />
        <path d="M242 142 H258 V110" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === "commerce") {
    return (
      <svg
        viewBox="0 0 400 220"
        className="w-full h-full text-white/25 group-hover:text-white/40 transition-colors duration-300"
        fill="none"
        aria-hidden="true"
      >
        <rect x="24" y="24" width="352" height="172" stroke="currentColor" strokeWidth="1" />
        <rect x="40" y="42" width="196" height="136" stroke="currentColor" strokeWidth="1" />
        <circle cx="138" cy="110" r="24" stroke="currentColor" strokeWidth="1" />
        <polygon points="132,99 152,110 132,121" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1" />
        <rect x="252" y="42" width="108" height="84" stroke="currentColor" strokeWidth="1" />
        <line x1="264" y1="62" x2="340" y2="62" stroke="currentColor" strokeWidth="1" />
        <line x1="264" y1="80" x2="328" y2="80" stroke="currentColor" strokeWidth="1" />
        <line x1="264" y1="98" x2="344" y2="98" stroke="currentColor" strokeWidth="1" />
        <rect x="252" y="138" width="108" height="40" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 220"
      className="w-full h-full text-white/25 group-hover:text-white/40 transition-colors duration-300"
      fill="none"
      aria-hidden="true"
    >
      <rect x="24" y="24" width="352" height="172" stroke="currentColor" strokeWidth="1" />
      <rect x="40" y="42" width="96" height="62" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
      <rect x="152" y="42" width="96" height="62" stroke="currentColor" strokeWidth="1" />
      <rect x="264" y="42" width="96" height="62" stroke="currentColor" strokeWidth="1" />
      <rect x="40" y="120" width="208" height="58" stroke="currentColor" strokeWidth="1" />
      <rect x="264" y="120" width="96" height="58" stroke="currentColor" strokeWidth="1" />
      <line x1="278" y1="142" x2="346" y2="142" stroke="currentColor" strokeWidth="1" />
      <line x1="278" y1="158" x2="324" y2="158" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [selected]);

  const openModal = (project: ProjectItem, buttonEl: HTMLButtonElement) => {
    triggerRef.current = buttonEl;
    setActiveShotIndex(0);
    setSelected(project);
  };

  return (
    <section
      id="projects"
      className="py-14 sm:py-20 lg:py-24 border-t border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-16">
        <div
          data-reveal
          className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-12"
        >
          <div>
            <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
              Selected Work
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Projects
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 sm:text-right max-w-sm">
            ERP, SaaS, live-commerce, and fulfillment builds.{" "}
            <span className="lg:hidden text-neutral-500">Swipe cards →</span>
          </p>
        </div>

        {/* Horizontal snap-scroll on mobile/tablet, 1 + 3 card grid on desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-12 lg:gap-4">
          {projects.map((project, index) => {
            const isLead = index === 0;
            return (
              <article
                key={project.id}
                data-reveal
                data-reveal-delay={String(index * 60)}
                className={`reveal shrink-0 w-[86vw] max-w-[360px] sm:w-[68vw] sm:max-w-[440px] lg:w-auto lg:max-w-none snap-start group rounded-xl bg-[#0b0b0b] border border-white/[0.07] hover:border-white/[0.16] transition-colors duration-200 overflow-hidden flex flex-col justify-between ${
                  isLead ? "lg:col-span-12 lg:grid lg:grid-cols-12" : "lg:col-span-4"
                }`}
              >
                {/* Project Screenshot or Schematic */}
                <div
                  className={`relative overflow-hidden bg-[#101010] ${
                    isLead
                      ? "lg:col-span-6 h-44 sm:h-52 lg:h-full lg:min-h-[280px]"
                      : "h-44"
                  }`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} interface screenshot`}
                      fill
                      sizes={
                        isLead
                          ? "(max-width: 1024px) 86vw, 50vw"
                          : "(max-width: 1024px) 86vw, 33vw"
                      }
                      quality={85}
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full p-4 flex items-center justify-center">
                      <ProjectSchematic variant={project.schematic} />
                    </div>
                  )}
                </div>

                {/* Summary & Actions */}
                <div
                  className={`p-5 sm:p-6 flex flex-col justify-between flex-1 ${
                    isLead ? "lg:col-span-6 lg:p-8" : ""
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      {project.category}
                    </p>
                    <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-4 line-clamp-3 lg:line-clamp-none">
                      {project.description}
                    </p>

                    {/* Monospace inline stack (zero pill badges) */}
                    <div className="font-mono text-[11px] text-neutral-300 mb-5 flex flex-wrap gap-x-2 gap-y-1">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          {i > 0 && (
                            <span aria-hidden="true" className="text-white/20">
                              /
                            </span>
                          )}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
                    <div className="flex items-center gap-4">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors py-1"
                        >
                          <Github size={14} />
                          <span>{project.githubLabel ?? "Code"}</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500">
                          <Lock size={13} />
                          <span>Private Repo</span>
                        </span>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live demo`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors py-1"
                        >
                          <ExternalLink size={14} />
                          <span>Live</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => openModal(project, e.currentTarget)}
                      aria-label={`Inspect ${project.title} architecture and screenshots`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-white bg-[#161616] border border-white/[0.12] hover:bg-white hover:text-black px-3 py-1.5 min-h-[36px] rounded-lg transition-colors"
                    >
                      <span>{project.gallery?.length ? "Screens & Specs" : "Details"}</span>
                      <Maximize2 size={12} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Architecture & Screenshot Inspector Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4 bg-black/80"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-[#0b0b0b] border border-white/[0.15] rounded-t-2xl sm:rounded-xl shadow-2xl panel-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-6 py-4 bg-[#0b0b0b] border-b border-white/[0.08]">
              <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
                {selected.category}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="p-2 text-neutral-400 hover:text-white border border-white/[0.1] rounded-lg transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 sm:p-8 space-y-5">
              {selected.gallery && selected.gallery.length > 0 && (
                <div className="space-y-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#070707]">
                    <Image
                      src={selected.gallery[activeShotIndex].src}
                      alt={`${selected.title} — ${selected.gallery[activeShotIndex].label}`}
                      fill
                      sizes="(max-width: 768px) 95vw, 620px"
                      quality={85}
                      className="object-cover object-top"
                    />
                  </div>
                  <div
                    role="tablist"
                    aria-label="Project screenshots"
                    className="flex flex-wrap rounded-lg border border-white/[0.1] bg-[#070707] overflow-hidden w-fit"
                  >
                    {selected.gallery.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        role="tab"
                        aria-selected={activeShotIndex === idx}
                        onClick={() => setActiveShotIndex(idx)}
                        className={`px-3 py-1.5 font-mono text-[11px] border-r last:border-r-0 border-white/[0.08] transition-colors ${
                          activeShotIndex === idx
                            ? "bg-white text-black"
                            : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        {shot.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2"
                >
                  {selected.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {selected.description}
                </p>
              </div>

              <div className="p-4 rounded-lg border border-white/[0.08] bg-[#070707]">
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-1.5">
                  Architecture
                </p>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {selected.architectureNote}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-2.5">
                  Key Capabilities
                </p>
                <ul className="space-y-2">
                  {selected.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-300"
                    >
                      <ArrowRight size={13} className="text-white/50 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-xs text-neutral-400">
                  {selected.technologies.join(" · ")}
                </div>
                <div className="flex items-center gap-3">
                  {selected.github ? (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg border border-white/[0.15] text-white hover:bg-white hover:text-black transition-colors"
                    >
                      <Github size={14} />
                      <span>{selected.githubLabel ?? "GitHub"}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 border border-white/[0.08] px-3 py-1.5 rounded-lg">
                      <Lock size={12} />
                      <span>Private Repository</span>
                    </span>
                  )}
                  {selected.live && (
                    <a
                      href={selected.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
