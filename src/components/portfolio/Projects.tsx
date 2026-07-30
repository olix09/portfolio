"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink, ChevronDown } from "lucide-react";

/*
  PLACEHOLDER: Project Data
  ========================
  Replace each object below with your real project information.
  To add a project image:
    1. Place screenshot in /public/images/projects/ (create the folder if needed)
    2. Set `image` to the path, e.g. "/images/projects/ecommerce.png"
    3. In the ProjectCard component below, replace the "Project Preview"
       placeholder div with an <Image> component using project.image

  To add/remove projects, simply add or remove objects from this array.
  The grid will automatically adjust.
*/
const projects = [
  {
    title: "Project Title", // PLACEHOLDER: e.g. "E-Commerce Platform"
    description: "A brief description of the project and the problem it solves. Showcase your skills and the technologies used.",
    image: null, // PLACEHOLDER: Set to image path like "/images/projects/my-project.png"
    technologies: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com/olix09", // PLACEHOLDER: Replace with project-specific repo URL
    live: "#", // PLACEHOLDER: Replace with live demo URL, e.g. "https://myproject.com"
    features: ["Feature One", "Feature Two", "Feature Three"], // PLACEHOLDER: List real key features
  },
  {
    title: "Project Title", // PLACEHOLDER: e.g. "Task Management App"
    description: "A brief description of the project and the problem it solves. Showcase your skills and the technologies used.",
    image: null, // PLACEHOLDER: Set to image path
    technologies: ["Next.js", "TypeScript", "MongoDB"],
    github: "https://github.com/olix09", // PLACEHOLDER: Replace with project-specific repo URL
    live: "#", // PLACEHOLDER: Replace with live demo URL
    features: ["Feature One", "Feature Two", "Feature Three"], // PLACEHOLDER: List real key features
  },
  {
    title: "Project Title", // PLACEHOLDER: e.g. "Portfolio Generator"
    description: "A brief description of the project and the problem it solves. Showcase your skills and the technologies used.",
    image: null, // PLACEHOLDER: Set to image path
    technologies: ["Django", "Python", "Firebase"],
    github: "https://github.com/olix09", // PLACEHOLDER: Replace with project-specific repo URL
    live: "#", // PLACEHOLDER: Replace with live demo URL
    features: ["Feature One", "Feature Two", "Feature Three"], // PLACEHOLDER: List real key features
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
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.15] overflow-hidden transition-all duration-300 relative"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/*
        PLACEHOLDER: Project Image Area
        ===============================
        Currently shows a gray placeholder. To show a real screenshot:
        1. Uncomment the <Image> block below
        2. Delete the placeholder <motion.div> that says "Project Preview"
        3. Make sure project.image is set in the data above
      */}
      <div className="relative h-44 bg-gradient-to-br from-white/[0.04] to-white/[0.01] flex items-center justify-center border-b border-white/[0.04] overflow-hidden">
        {/* PLACEHOLDER: Uncomment this block and delete the placeholder div below to show project screenshots:
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        )}
        */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="text-xs text-white/20 tracking-widest uppercase"
        >
          Project Preview
        </motion.div>
        {/* Hover overlay with links */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ scale: 1.1 }}
            className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-75 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black"
          >
            <Github size={16} />
          </motion.a>
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ scale: 1.1 }}
            className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-150 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black"
          >
            <ExternalLink size={16} />
          </motion.a>
        </div>
      </div>

      <div className="p-6 relative z-10">
        <h3 className="text-base font-semibold text-white mb-2 tracking-tight group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed mb-4 group-hover:text-white/50 transition-colors duration-300">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 rounded-full bg-white/[0.05] text-white/50 group-hover:bg-white/[0.1] group-hover:text-white/70 transition-all duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Key Features */}
        <div className="mb-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-1 text-xs text-white/30 hover:text-white/60 transition-colors group/btn"
          >
            {expanded ? "Hide Features" : "View Features"}
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={12} />
            </motion.span>
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-2 space-y-1.5 overflow-hidden"
              >
                {project.features.map((feature) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs text-white/40 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/30" />
                    {feature}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Links - visible below fold */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/[0.04]">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 2 }}
            className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors"
          >
            <Github size={14} />
            Code
          </motion.a>
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 2 }}
            className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors"
          >
            <ExternalLink size={14} />
            Live Demo
          </motion.a>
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
