"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand project goals, user needs, and technical requirements.",
  },
  {
    number: "02",
    title: "Design & Plan",
    description:
      "Create interfaces, define architecture, and plan scalable solutions.",
  },
  {
    number: "03",
    title: "Develop & Deliver",
    description:
      "Build responsive, optimized, and secure applications.",
  },
];

const stats = [
  { value: "02+", label: "Years Of Experience" },
  { value: "20+", label: "Projects Completed" },
  { value: "05+", label: "Clients Served" },
];

function ProcessStep({
  step,
  index,
}: {
  step: (typeof processSteps)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 group relative overflow-hidden"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      <div className="relative z-10">
        <motion.span
          whileHover={{ scale: 1.2 }}
          className="text-2xl font-bold text-white/10 mb-3 block group-hover:text-white/20 transition-colors duration-300"
        >
          {step.number}
        </motion.span>
        <h4 className="text-sm font-semibold text-white mb-2">
          {step.title}
        </h4>
        <p className="text-xs text-white/40 leading-relaxed group-hover:text-white/50 transition-colors duration-300">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
      whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}
      className="text-center py-8 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.15] transition-all duration-300 group relative overflow-hidden"
    >
      {/* Hover radial glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      <div className="relative z-10">
        <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white block mb-2 group-hover:scale-110 transition-transform duration-300 inline-block">
          {stat.value}
        </span>
        <span className="text-xs sm:text-sm text-white/30 group-hover:text-white/50 transition-colors duration-300">
          {stat.label}
        </span>
      </div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-sm text-white/30 tracking-widest uppercase mb-3">
            Get To Know Me
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            About Me
          </h2>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm sm:text-base text-white/50 leading-relaxed max-w-2xl mx-auto text-center mb-20"
        >
          I&apos;m a Full Stack Developer who enjoys transforming ideas into
          modern, high-performance web applications. I focus on building clean,
          scalable, and user-friendly solutions with attention to both design and
          functionality. My goal is to create digital experiences that are fast,
          reliable, and built to last.
        </motion.p>

        {/* My Approach */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg font-semibold text-white mb-8"
          >
            My Approach
          </motion.h3>

          <div className="grid sm:grid-cols-3 gap-4">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
