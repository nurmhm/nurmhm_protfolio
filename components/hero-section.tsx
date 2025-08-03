"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Download,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { DynamicCodeDisplay } from "./dynamic-code-display"; // Import the new component
import Image from "next/image";

interface HeroSectionProps {
  onToggleCLI: () => void;
}

export function HeroSection({ onToggleCLI }: HeroSectionProps) {
  const [downloadMessage, setDownloadMessage] = useState<string | null>(null);

  const handleDownloadResume = () => {
    setDownloadMessage(
      "Simulating download... (In a real app, your resume would download here!)"
    );
    setTimeout(() => {
      setDownloadMessage(null);
    }, 3000); // Clear message after 3 seconds
    // In a real application, you would trigger the file download here
    // For example: window.open('/path/to/your/resume.pdf', '_blank');
  };

  const codeSnippets = [
    `// Crafting pixel-perfect UIs
const portfolio = {
developer: "Nur Mohammad",
skills: ["React", "Next.js", "TypeScript"],
passion: "Building amazing web apps"
};`,
    `// Optimizing for performance
function optimizeApp() {
console.log("Fast load times, smooth interactions!");
return "User experience enhanced.";
}`,
    `// Solving complex challenges
class FrontendEngineer {
solve(problem) {
  return \`Solution for \${problem} found!\`;
}
}`,
  ];

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden pt-16"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side - Main Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white space-y-8"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="drop-shadow-lg"
            >
              <h1 className="text-6xl lg:text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent leading-tight">
                Nur Mohammad
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="drop-shadow-md"
            >
              <p className="text-2xl lg:text-3xl text-gray-300 font-light">
                Frontend Developer
              </p>
              <p className="text-lg text-blue-400 font-medium">
                React.js • Next.js • TypeScript Specialist
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="space-y-4"
          >
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
              Passionate Frontend Developer with 2+ years of experience building
              scalable, performant, and user-friendly web applications.
              Currently crafting amazing HealthTech solutions at Trodad
              International.
            </p>

            <div className="flex flex-wrap gap-4 text-gray-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+8801770514004</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>nurmd7228@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              onClick={handleDownloadResume}
            >
              <Download className="w-5 h-5 mr-2" />
              Download Resume
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-green-500 text-green-400 hover:bg-green-500/20 hover:border-green-400 bg-transparent"
              onClick={onToggleCLI}
            >
              <Terminal className="w-5 h-5 mr-2" />
              Open CLI
            </Button>

            <div className="flex gap-3">
              <Button
                size="icon"
                variant="outline"
                className="border-gray-600 hover:bg-gray-800 bg-transparent"
                asChild
              >
                <a
                  href="https://github.com/nurmhm"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-gray-600 hover:bg-gray-800 bg-transparent"
                asChild
              >
                <a
                  href="https://linkedin.com/in/nurmhm7228"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-gray-600 hover:bg-gray-800 bg-transparent"
                asChild
              >
                <a href="mailto:nurmd7228@gmail.com" title="Send Email">
                  <Mail className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </motion.div>
          {downloadMessage && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-400 text-sm mt-2"
            >
              {downloadMessage}
            </motion.p>
          )}
        </motion.div>

        {/* Right Side - Dynamic Code Display and Floating Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <DynamicCodeDisplay codeSnippets={codeSnippets} />

          {/* Floating Small Image - Moved to bottom-right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-xl z-20"
          >
            <Image
              src="/me.jpeg"
              alt="Nur Mohammad's professional headshot"
              className="w-full h-full object-cover"
              width={96}
              height={96}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
