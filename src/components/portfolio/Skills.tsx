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
      className="py-24 lg:py-32 border-b border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div
          data-reveal
          className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div>
            <p className="font-mono text-xs text-neutral-400 tracking-widest uppercase mb-3">
              03 / What I Work With
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Skills
            </h2>
          </div>

          {/* Domain filter tabs (no pill badges) */}
          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap border border-white/[0.1] bg-[#080808]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
              className={`px-3.5 py-2 font-mono text-xs border-r border-white/[0.08] transition-colors ${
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
                className={`px-3.5 py-2 font-mono text-xs ${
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

        {/* Clean Monospace Technical Matrix */}
        <div
          className={`grid gap-px bg-white/[0.08] border border-white/[0.08] ${
            visibleCategories.length === 1
              ? "grid-cols-1"
              : "sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {visibleCategories.map((category, catIndex) => (
            <div
              key={category.id}
              className="bg-[#070707] p-6 lg:p-7 flex flex-col justify-between panel-enter"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.06]">
                  <h3 className="text-sm font-semibold text-white tracking-tight">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                    0{catIndex + 1}
                  </span>
                </div>

                <ul className="divide-y divide-white/[0.05]">
                  {category.skills.map((skill, idx) => (
                    <li
                      key={skill}
                      className="py-2.5 flex items-center justify-between text-xs sm:text-sm text-neutral-300 hover:text-white transition-colors"
                    >
                      <span>{skill}</span>
                      <span className="font-mono text-[10px] text-neutral-500 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
