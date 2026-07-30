"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, Layout, Server, Wrench } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "Full Stack Web Development",
    description:
      "I build complete web applications from the ground up, creating responsive frontends and powerful backend systems that are secure, scalable, and easy to maintain.",
    tags: ["Responsive UI", "REST APIs"],
  },
  {
    icon: Layout,
    title: "Frontend Development",
    description:
      "I create fast, modern, and interactive user interfaces that deliver smooth experiences across desktop, tablet, and mobile devices.",
    tags: ["React & Next.js", "Performance Optimized"],
  },
  {
    icon: Server,
    title: "Backend & API Development",
    description:
      "I develop secure backend services, databases, and APIs that power web applications with efficient data management and authentication.",
    tags: ["Database Design", "Secure Authentication"],
  },
  {
    icon: Wrench,
    title: "Custom Web Solutions",
    description:
      "I transform business ideas into tailored web applications with features designed to meet specific goals, improve workflows, and scale as your needs grow.",
    tags: ["Custom Features", "Scalable Architecture"],
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-300 flex flex-col relative overflow-hidden"
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-3/4 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-500" />

      <div className="relative z-10 flex flex-col h-full">
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
          className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-4 group-hover:border-white/20 group-hover:bg-white/[0.08] transition-all duration-300"
        >
          <Icon size={18} className="text-white/40 group-hover:text-white/70 transition-colors duration-300" />
        </motion.div>
        <h3 className="text-base font-semibold text-white mb-3 tracking-tight">
          {service.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed mb-6 flex-1 group-hover:text-white/50 transition-colors duration-300">
          {service.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-white/[0.05] text-white/50 group-hover:bg-white/[0.1] group-hover:text-white/70 transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-sm text-white/30 tracking-widest uppercase mb-3">
            What I Do
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Services
          </h2>
          <p className="text-sm text-white/40 mt-4 max-w-md">
            Designing clean, scalable, responsive web applications that drive
            results.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
