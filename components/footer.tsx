"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-gray-950 py-10 text-gray-400 text-center text-sm border-t border-gray-800"
    >
      <div className="max-w-6xl mx-auto px-4 space-y-4">
        <p>&copy; {new Date().getFullYear()} Nur Mohammad. All rights reserved.</p>
        <p>Built with Next.js, React, and Tailwind CSS</p>
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/nurmhm"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            title="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/nurmhm7228"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:nurmd7228@gmail.com" className="hover:text-white transition-colors" title="Email">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.footer>
  )
}
