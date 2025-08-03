"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Wrench, Globe, Palette, Server } from "lucide-react"

const skillCategories = [
  {
    title: "Frontend Technologies",
    icon: Code,
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Vite"],
    color: "from-blue-500 to-cyan-500",
    borderColor: "border-blue-500/30",
  },
  {
    title: "Libraries & Frameworks",
    icon: Wrench,
    skills: ["Redux", "Zustand", "React Hook Form", "Zod", "TanStack Query", "TanStack Table", "TanStack Router"],
    color: "from-purple-500 to-pink-500",
    borderColor: "border-purple-500/30",
  },
  {
    title: "Development Tools",
    icon: Globe,
    skills: ["Git", "GitHub", "VS Code", "Netlify", "Vercel", "Firebase", "RESTful APIs"],
    color: "from-green-500 to-emerald-500",
    borderColor: "border-green-500/30",
  },
  {
    title: "Backend Integration",
    icon: Server,
    skills: ["Node.js", "Express.js", "Django REST Framework", "Laravel", "MongoDB", "PostgreSQL"],
    color: "from-yellow-500 to-orange-500",
    borderColor: "border-yellow-500/30",
  },
  {
    title: "Design & UI/UX",
    icon: Palette,
    skills: ["Figma", "Responsive Design", "User Experience", "Accessibility", "Design Systems"],
    color: "from-rose-500 to-red-500",
    borderColor: "border-rose-500/30",
  },
  {
    title: "Databases & Storage",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Firebase", "Local Storage", "Session Storage"],
    color: "from-indigo-500 to-blue-500",
    borderColor: "border-indigo-500/30",
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">Technologies and tools I use to bring ideas to life</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                className={`bg-gray-900/50 border ${category.borderColor} hover:border-opacity-70 transition-all duration-300 h-full group`}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-white">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color}`}>
                      <category.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg">{category.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                        viewport={{ once: true }}
                      >
                        <Badge
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:border-blue-500 hover:text-blue-400 transition-all duration-300 cursor-pointer"
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <Card className="bg-gray-900/50 border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-cyan-400">Soft Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Problem Solving",
                  "Team Collaboration",
                  "Communication",
                  "Fast Learning",
                  "Adaptability",
                  "Time Management",
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-pink-500/30">
            <CardHeader>
              <CardTitle className="text-pink-400">Languages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 font-medium">Bengali</span>
                  <Badge className="bg-green-600">Native</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 font-medium">English</span>
                  <Badge className="bg-blue-600">Professional</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
