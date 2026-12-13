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
      className="py-24 lg:py-32 border-b border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div
          data-reveal
          className="reveal grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-neutral-400 tracking-widest uppercase mb-3">
              02 / Get To Know Me
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              About Me
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              {siteConfig.aboutBio}
            </p>
          </div>

          {/* Interactive 01 / 02 / 03 Engineering Approach Stepper */}
          <div className="lg:col-span-7 border border-white/[0.08] bg-[#080808]">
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
                    className={`px-4 py-4 text-left border-r last:border-r-0 border-white/[0.08] transition-colors ${
                      isSelected
                        ? "bg-white text-black"
                        : "bg-transparent text-neutral-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] tabular-nums mb-1 ${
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
              className="p-6 sm:p-8 panel-enter"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                  Phase {current.number} — {current.title}
                </span>
                <span className="font-mono text-xs text-neutral-500 tabular-nums">
                  {activeStep + 1} / {processSteps.length}
                </span>
              </div>

              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed mb-6">
                {current.summary}
              </p>

              <ul className="space-y-2.5 border-t border-white/[0.06] pt-5">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-xs sm:text-sm text-neutral-400"
                  >
                    <ArrowRight size={13} className="text-white/50 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Hairline Stats Row */}
        <div
          data-reveal
          className="reveal grid grid-cols-1 sm:grid-cols-3 border-t border-l border-white/[0.08]"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-8 border-r border-b border-white/[0.08] bg-[#070707] flex items-baseline justify-between gap-4"
            >
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 text-right">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
