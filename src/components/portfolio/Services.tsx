import { Layers, Layout, Server, Wrench } from "lucide-react";
import { services } from "@/data/portfolio";

const serviceIcons = [Layers, Layout, Server, Wrench];

export default function Services() {
  return (
    <section
      id="services"
      className="py-14 sm:py-20 lg:py-24 border-t border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-16">
        <div
          data-reveal
          className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-12"
        >
          <div>
            <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
              What I Do
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Services
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 sm:text-right max-w-sm">
            Clean, fast web applications built for real traffic.{" "}
            <span className="sm:hidden text-neutral-500">Swipe cards →</span>
          </p>
        </div>

        {/* Horizontal snap row on mobile, 2x2 grid on tablet/desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-5 px-5 pb-2 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-4">
          {services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <article
                key={service.title}
                data-reveal
                data-reveal-delay={String(index * 60)}
                className="reveal shrink-0 w-[82vw] max-w-[320px] sm:w-auto sm:max-w-none snap-start group p-5 sm:p-7 rounded-xl bg-[#0b0b0b] border border-white/[0.07] hover:border-white/[0.16] transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-9 h-9 rounded-lg bg-[#141414] flex items-center justify-center">
                      <Icon
                        size={16}
                        className="text-neutral-300 group-hover:text-white transition-colors"
                      />
                    </div>
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                {/* Clean monospace capability markers (no pill badges) */}
                <div className="pt-3 border-t border-white/[0.06] font-mono text-[11px] text-neutral-400 flex flex-wrap gap-x-3 gap-y-1">
                  {service.capabilities.map((cap, capIndex) => (
                    <span key={cap} className="inline-flex items-center gap-2">
                      {capIndex > 0 && (
                        <span aria-hidden="true" className="text-white/20">
                          /
                        </span>
                      )}
                      <span>{cap}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
