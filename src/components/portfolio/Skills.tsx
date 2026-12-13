"use client";

import { useState } from "react";
import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const visibleCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeFilter);

  return (
    <section
      id="skills"
      className="py-14 sm:py-20 lg:py-24 border-t border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-16">
        <div
          data-reveal
          className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12"
        >
          <div>
            <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
              Tech Stack
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Skills
            </h2>
          </div>

          {/* Domain filter tabs (no pill badges) */}
          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap rounded-lg border border-white/[0.08] bg-[#0b0b0b] overflow-hidden w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-2 font-mono text-xs border-r border-white/[0.08] transition-colors min-h-[38px] ${
                activeFilter === "all"
                  ? "bg-white text-black"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              All
            </button>
            {skillCategories.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3 py-2 font-mono text-xs min-h-[38px] ${
                  idx < skillCategories.length - 1
                    ? "border-r border-white/[0.08]"
                    : ""
                } transition-colors ${
                  activeFilter === cat.id
                    ? "bg-white text-black"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {cat.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal snap on mobile when viewing All; clean grid on tablet/desktop */}
        <div
          className={
            visibleCategories.length === 1
              ? "grid grid-cols-1"
              : "flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-5 px-5 pb-2 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
          }
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className={`${
                visibleCategories.length > 1
                  ? "shrink-0 w-[78vw] max-w-[300px] sm:w-auto sm:max-w-none snap-start"
                  : ""
              } rounded-xl bg-[#0b0b0b] border border-white/[0.07] p-5 sm:p-6 panel-enter`}
            >
              <div className="pb-3 mb-3 border-b border-white/[0.06]">
                <h3 className="text-sm font-semibold text-white tracking-tight">
                  {category.title}
                </h3>
              </div>

              <ul
                className={
                  visibleCategories.length === 1
                    ? "grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2.5"
                    : "grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-2"
                }
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-xs sm:text-sm text-neutral-300 hover:text-white transition-colors truncate"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
