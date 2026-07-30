"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >
      {/* Background orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-white/[0.015] rounded-full blur-3xl" />
      {/* Animated floating line */}
      <motion.div
        className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/[0.04] to-transparent"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 lg:px-16 w-full">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-sm text-white/40 tracking-widest uppercase mb-4"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-4"
            >
              Oli{" "}
              <span className="text-white/20">Alemayehu</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg sm:text-xl text-white/60 font-medium mb-6"
            >
              Full Stack Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-sm sm:text-base text-white/40 leading-relaxed max-w-lg mb-8"
            >
              I design and develop modern web applications with a focus on
              clean code, performance, and great user experiences. From intuitive
              interfaces to robust backend systems, I enjoy creating solutions
              that make an impact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 text-sm font-medium px-6 py-2.5 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 group"
              >
                Let&apos;s Talk
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </motion.a>

              {/*
                PLACEHOLDER: Download CV Button
                ================================
                Currently links to "/" (homepage). To make it download your CV:
                1. Place your CV file in /public/ (e.g., /public/oli-alemayehu-cv.pdf)
                2. Change the href below to "/oli-alemayehu-cv.pdf"
                3. Add `download` attribute: <a href="/oli-alemayehu-cv.pdf" download>
              */}
              <motion.a
                href="/" // PLACEHOLDER: Replace with your CV file path, e.g. "/oli-alemayehu-cv.pdf"
                // download  // PLACEHOLDER: Uncomment this attribute to trigger download
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 text-sm font-medium px-6 py-2.5 rounded-full text-white/50 hover:text-white hover:bg-white/[0.05] transition-all duration-300"
              >
                Download CV
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex items-center gap-5 mt-8"
            >
              <motion.a
                href="https://github.com/olix09"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-white/30 hover:text-white transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={20} />
              </motion.a>
              {/* PLACEHOLDER: LinkedIn — Replace href="#" with your LinkedIn profile URL */}
              <motion.a
                href="#" // PLACEHOLDER: Replace with your LinkedIn URL, e.g. "https://linkedin.com/in/oli-alemayehu"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-white/30 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative"
            >
              {/* Glow behind image */}
              <motion.div
                className="absolute -inset-4 bg-white/[0.03] rounded-[2rem] blur-2xl"
                animate={{ scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              {/*
                PLACEHOLDER: Profile Photo
                ==========================
                Replace "/images/profile.png" with your actual photo path.
                1. Place your photo in /public/images/profile.png (or any filename)
                2. Update the `src` prop below to match your file path
                3. Supported formats: .png, .jpg, .webp
                Example: src="/images/my-photo.jpg"
              */}
              <div className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-72 md:h-[22rem] lg:w-80 lg:h-[28rem] rounded-3xl overflow-hidden group">
                <Image
                  src="/images/profile.png" // PLACEHOLDER: Replace with your actual photo path
                  alt="Oli Alemayehu"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={() =>
            document
              .querySelector("#services")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span className="text-[10px] text-white/20 tracking-widest uppercase">
            Scroll
          </span>
          <ArrowDown size={14} className="text-white/20" />
        </motion.div>
      </motion.div>
    </section>
  );
}
