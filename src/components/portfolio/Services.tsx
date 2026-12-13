import { Layers, Layout, Server, Wrench } from "lucide-react";
import { services } from "@/data/portfolio";

const serviceIcons = [Layers, Layout, Server, Wrench];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 lg:py-32 border-b border-white/[0.06] cv-auto"
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div
          data-reveal
          className="reveal grid lg:grid-cols-12 gap-6 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-neutral-400 tracking-widest uppercase mb-3">
              01 / What I Do
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Services
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-neutral-400 leading-relaxed lg:text-right">
            Designing clean, scalable, responsive web applications that drive
            measurable results.
          </p>
        </div>

        {/* Swiss 2x2 architectural grid with shared 1px hairline borders */}
        <div className="grid md:grid-cols-2 border-t border-l border-white/[0.08]">
          {services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <article
                key={service.title}
                data-reveal
                data-reveal-delay={String(index * 70)}
                className="reveal group p-8 lg:p-10 border-r border-b border-white/[0.08] bg-[#070707] hover:bg-[#0d0d0d] transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs text-neutral-500 tabular-nums group-hover:text-neutral-300 transition-colors">
                      {service.index}
                    </span>
                    <div className="w-9 h-9 border border-white/[0.1] bg-[#0b0b0b] flex items-center justify-center group-hover:border-white/30 transition-colors">
                      <Icon
                        size={16}
                        className="text-neutral-400 group-hover:text-white transition-colors"
                      />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                {/* Clean monospace capability markers (no pill badges) */}
                <div className="pt-4 border-t border-white/[0.06] font-mono text-[11px] text-neutral-400 flex flex-wrap gap-x-4 gap-y-1">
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
