"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, ExternalLink, Briefcase, Award, Code } from "lucide-react"

const experiences = [
  {
    title: "Frontend Developer",
    company: "Trodad International",
    location: "Mohakhali (DOHS), Dhaka",
    period: "May 2025 – Present",
    type: "Full-time",
    status: "current",
    description: "Developing and maintaining a scalable HealthTech platform using a modern React ecosystem.",
    achievements: [
      "Implementing reusable and modular frontend components with Next.js, Tailwind CSS, and TanStack libraries",
      "Collaborating with backend team to integrate Django REST APIs for building data-driven features",
      "Creating interactive dashboards and enhancing development speed through clean code architecture",
      "Optimizing application performance and ensuring responsive design across all devices",
    ],
    technologies: ["React.js", "Next.js", "Tailwind CSS", "TanStack", "Django REST API", "TypeScript"],
  },
  {
    title: "Junior Frontend Developer",
    company: "Ankabut Software",
    location: "Rajshahi",
    period: "Jun 2024 – Apr 2025",
    type: "Full-time",
    status: "completed",
    description: "Developed and delivered frontend modules for various client projects and custom CMS platforms.",
    achievements: [
      "Successfully delivered over 30 frontend modules for various client projects",
      "Built responsive, performant, and pixel-perfect UIs using React.js and Tailwind CSS",
      "Integrated various third-party APIs ensuring clean code architecture and UI scalability",
      "Collaborated with design and backend teams to deliver high-quality solutions",
    ],
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "RESTful APIs", "Git", "Figma"],
    keyProject: {
      name: "RAJSEBA",
      description: "A home service booking platform built with Next.js, TypeScript, and Tailwind CSS",
      url: "rajseba.com",
    },
  },
]

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-gray-950 to-gray-800 text-white relative overflow-hidden"
    >
      {/* Background Gradients/Shapes for visual interest - kept subtle */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-purple-500/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob opacity-50"></div>
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-blue-500/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000 opacity-50"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">My professional journey in frontend development</p>
        </motion.div>

        <div className="relative">
          {/* Central Vertical Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-700 rounded-full z-0 hidden lg:block"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }} // Slide from left/right
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className={`relative mb-16 w-full ${
                index % 2 === 0 ? "lg:justify-start" : "lg:justify-end"
              } lg:flex lg:items-center`}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center z-20 hidden lg:flex ${
                  exp.status === "current"
                    ? "bg-green-500 shadow-lg shadow-green-500/30"
                    : "bg-blue-500 shadow-lg shadow-blue-500/30"
                } border-2 border-gray-900`}
              >
                <Briefcase className="w-3 h-3 text-white" />
              </div>

              {/* Experience Card */}
              <div className={`w-full relative ${index % 2 === 0 ? "lg:pr-8" : "lg:pl-8"} lg:w-[calc(50%-2rem)]`}>
                <Card className="bg-gray-900/70 border border-gray-700 rounded-xl h-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:border-blue-500/50">
                  <CardHeader className="pb-4 pt-6 px-6 relative z-10">
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`p-3 rounded-full ${
                          exp.status === "current" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"
                        }`}
                      >
                        <Briefcase className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <CardTitle className="text-3xl font-bold text-white leading-tight">{exp.title}</CardTitle>
                        <div className="text-xl font-semibold text-yellow-400">{exp.company}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400 text-sm bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-purple-400" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-cyan-400" />
                        <span>{exp.period}</span>
                      </div>
                      <Badge
                        className={`text-white px-3 py-1 rounded-full text-xs font-medium ml-auto ${
                          exp.status === "current" ? "bg-green-600" : "bg-blue-600"
                        }`}
                      >
                        {exp.status === "current" ? "Current Role" : "Completed"}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0 px-6 pb-6 space-y-8">
                    <p className="text-gray-300 leading-relaxed text-lg border-l-4 border-gray-700 pl-4">
                      {exp.description}
                    </p>

                    <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
                      <h4 className="text-xl font-semibold text-purple-400 mb-4 flex items-center gap-3">
                        <Award className="w-6 h-6" /> Key Achievements:
                      </h4>
                      <ul className="space-y-3">
                        {exp.achievements.map((achievement, achIndex) => (
                          <motion.li
                            key={achIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: achIndex * 0.05 }}
                            viewport={{ once: true }}
                            className="flex items-start gap-3 text-gray-300 text-base"
                          >
                            <span className="text-green-400 mt-1 text-lg">✓</span>
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
                      <h4 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center gap-3">
                        <Code className="w-6 h-6" /> Technologies Used:
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {exp.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                            viewport={{ once: true }}
                          >
                            <Badge
                              variant="outline"
                              className="border-gray-600 text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors text-sm px-3 py-1"
                            >
                              {tech}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {exp.keyProject && (
                      <div className="bg-gray-800 p-5 rounded-lg border border-gray-700">
                        <h4 className="text-xl font-semibold text-yellow-400 mb-3 flex items-center gap-3">
                          <ExternalLink className="w-6 h-6" />
                          Key Project
                        </h4>
                        <div className="space-y-2">
                          <p className="text-white font-semibold text-lg">{exp.keyProject.name}</p>
                          <p className="text-gray-300 text-base">{exp.keyProject.description}</p>
                          <a
                            href={`https://${exp.keyProject.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline flex items-center gap-2 text-sm"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Visit {exp.keyProject.name}
                          </a>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
