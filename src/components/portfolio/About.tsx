"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { processSteps, siteConfig, stats } from "@/data/portfolio";

export default function About() {
  const [activeStep, setActiveStep] = useState(0);
  const current = processSteps[activeStep];

  return (
    <section
      id="about"
      className="py-14 sm:py-20 lg:py-24 border-t border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-16">
        <div
          data-reveal
          className="reveal grid lg:grid-cols-12 gap-8 lg:gap-12 mb-8 sm:mb-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
              About Me
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              How I build software
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              {siteConfig.aboutBio}
            </p>
          </div>

          {/* Interactive 01 / 02 / 03 Approach Tabs */}
          <div className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#0b0b0b] overflow-hidden">
            <div
              role="tablist"
              aria-label="Engineering workflow steps"
              className="grid grid-cols-3 border-b border-white/[0.08]"
            >
              {processSteps.map((step, index) => {
                const isSelected = activeStep === index;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`step-panel-${step.number}`}
                    id={`step-tab-${step.number}`}
                    onClick={() => setActiveStep(index)}
                    className={`px-3 sm:px-4 py-3 text-left border-r last:border-r-0 border-white/[0.08] transition-colors min-h-[44px] ${
                      isSelected
                        ? "bg-white text-black"
                        : "bg-transparent text-neutral-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10px] tabular-nums mb-0.5 ${
                        isSelected ? "text-black/60" : "text-neutral-500"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold block truncate">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={current.number}
              role="tabpanel"
              id={`step-panel-${current.number}`}
              aria-labelledby={`step-tab-${current.number}`}
              className="p-5 sm:p-6 panel-enter"
            >
              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed mb-4">
                {current.summary}
              </p>

              <ul className="space-y-2 border-t border-white/[0.06] pt-4">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-400"
                  >
                    <ArrowRight size={13} className="text-white/50 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Compact 3-column Stats Strip (single row on mobile too) */}
        <div
          data-reveal
          className="reveal grid grid-cols-3 rounded-xl border border-white/[0.07] bg-[#0b0b0b] divide-x divide-white/[0.07]"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
            >
              <span className="text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="text-[11px] sm:text-xs text-neutral-400 leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
