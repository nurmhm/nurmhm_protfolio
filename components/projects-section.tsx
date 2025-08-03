"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "BoiZaar",
    subtitle: "Peer-to-Peer Book Marketplace",
    description:
      "A comprehensive marketplace platform connecting students for buying and selling used academic textbooks. Features include user authentication, advanced search functionality, direct messaging, and secure transaction handling.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Django", "PostgreSQL"],
    features: [
      "User authentication with secure login/registration",
      "Advanced book search and filtering system",
      "Real-time messaging between buyers and sellers",
      "Responsive design for all devices",
      "Book condition rating and review system",
    ],
    status: "In Development",
    statusColor: "bg-yellow-600",
    liveUrl: "https://trio-beam-boi-zaar.vercel.app",
    githubUrl: "https://github.com/nurmhm/boizaar", // Placeholder
    stats: {
      users: "500+",
      books: "1000+",
      transactions: "200+",
    },
  },
  {
    title: "StudyBuddyHub",
    subtitle: "Collaborative Study Platform",
    description:
      "A full-stack collaborative platform designed for group study sessions. Students can create study groups, share assignments, collaborate on projects, and track their academic progress together.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.io"],
    features: [
      "JWT-based authentication with role management",
      "Real-time collaboration tools",
      "Assignment creation and submission system",
      "Group chat and video calling integration",
      "Progress tracking and analytics",
    ],
    status: "Completed",
    statusColor: "bg-green-600",
    liveUrl: "#", // Placeholder
    githubUrl: "#", // Placeholder
    stats: {
      groups: "50+",
      assignments: "300+",
      users: "200+",
    },
  },
  {
    title: "RAJSEBA",
    subtitle: "Home Service Booking Platform",
    description:
      "A comprehensive service booking platform that connects customers with verified service providers for various home services including cleaning, repairs, maintenance, and more.",
    image: "/placeholder.svg?height=300&width=500",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "API Integration", "Payment Gateway"],
    features: [
      "Service provider verification system",
      "Real-time booking and scheduling",
      "Integrated payment processing",
      "Customer review and rating system",
      "Admin dashboard for service management",
    ],
    status: "Live",
    statusColor: "bg-blue-600",
    liveUrl: "https://rajseba.com",
    githubUrl: "#", // Placeholder
    stats: {
      services: "100+",
      providers: "500+",
      bookings: "2000+",
    },
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">Showcasing my latest work and technical expertise</p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-900/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 overflow-hidden">
                <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                  {/* Project Image */}
                  <div className={`relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <Badge className={`${project.statusColor} text-white`}>{project.status}</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`space-y-6 p-6 ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                      <p className="text-lg text-blue-400 font-medium mb-4">{project.subtitle}</p>
                      <p className="text-gray-300 leading-relaxed">{project.description}</p>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-lg font-semibold text-purple-400 mb-3">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                            viewport={{ once: true }}
                          >
                            <Badge
                              variant="outline"
                              className="border-gray-600 text-gray-300 hover:border-purple-400 hover:text-purple-400 transition-colors"
                            >
                              {tech}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="text-lg font-semibold text-green-400 mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: featureIndex * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-start gap-3 text-gray-300"
                          >
                            <span className="text-green-400 mt-1">•</span>
                            <span>{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Project Stats */}
                    <div className="grid grid-cols-3 gap-4 p-4 bg-gray-800/50 rounded-lg">
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-2xl font-bold text-cyan-400">{value}</div>
                          <div className="text-sm text-gray-400 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <Button
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        asChild
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                      <Button variant="outline" className="border-gray-600 hover:bg-gray-700 bg-transparent" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          View Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
