"use client";

import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.05] py-8 mt-auto">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {currentYear} Oli Alemayehu. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com/olix09"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-white/20 hover:text-white/60 transition-colors"
              aria-label="GitHub"
            >
              <Github size={16} />
            </motion.a>
            <motion.a
              href="#" // PLACEHOLDER: Replace with your LinkedIn URL
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-white/20 hover:text-white/60 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
