"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Project Title",
    description: "A brief description of the project and the problem it solves. Showcase your skills and the technologies used.",
    image: null,
    technologies: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com/olix09",
    live: "#",
    features: ["Feature One", "Feature Two", "Feature Three"],
  },
  {
    title: "Project Title",
    description: "A brief description of the project and the problem it solves. Showcase your skills and the technologies used.",
    image: null,
    technologies: ["Next.js", "TypeScript", "MongoDB"],
    github: "https://github.com/olix09",
    live: "#",
    features: ["Feature One", "Feature Two", "Feature Three"],
  },
  {
    title: "Project Title",
    description: "A brief description of the project and the problem it solves. Showcase your skills and the technologies used.",
    image: null,
    technologies: ["Django", "Python", "Firebase"],
    github: "https://github.com/olix09",
    live: "#",
    features: ["Feature One", "Feature Two", "Feature Three"],
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] overflow-hidden transition-all duration-300"
    >
      {/* Placeholder image area */}
      <div className="h-44 bg-gradient-to-br from-white/[0.04] to-white/[0.01] flex items-center justify-center border-b border-white/[0.04]">
        <span className="text-xs text-white/20 tracking-widest uppercase">
          Project Preview
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 rounded-full bg-white/[0.05] text-white/50"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Key Features - expandable on mobile */}
        <div className="mb-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-white/30 hover:text-white/60 transition-colors"
          >
            {expanded ? "Hide Features" : "View Features"}
          </button>
          {expanded && (
            <ul className="mt-2 space-y-1">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="text-xs text-white/40 flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/[0.04]">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors"
          >
            <Github size={14} />
            Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors"
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-sm text-white/30 tracking-widest uppercase mb-3">
            My Work
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Projects
          </h2>
          <p className="text-sm text-white/40 mt-4 max-w-md">
            A selection of projects that showcase my skills and experience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
