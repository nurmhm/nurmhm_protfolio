"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Zap, Target, Heart } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: Code,
      title: "2+ Years Experience",
      description: "Building modern web applications with React ecosystem",
      color: "text-blue-400",
    },
    {
      icon: Zap,
      title: "30+ Projects Delivered",
      description: "Successfully completed frontend modules for various clients",
      color: "text-yellow-400",
    },
    {
      icon: Target,
      title: "Performance Focused",
      description: "Optimizing applications for speed and user experience",
      color: "text-green-400",
    },
    {
      icon: Heart,
      title: "Passionate Developer",
      description: "Love creating solutions that solve real-world problems",
      color: "text-purple-400",
    },
  ]

  return (
    <section id="about" className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Passionate Frontend Developer crafting exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4">Hello, I'm Nur Mohammad</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a passionate Frontend Developer with expertise in modern web technologies. Currently working at
                <span className="text-green-400 font-semibold"> Trodad International</span>, where I develop scalable
                HealthTech platforms using the React ecosystem.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                My journey in web development started with a curiosity about how websites work, and it has evolved into
                a passion for creating clean, efficient, and user-friendly applications that solve real-world problems.
              </p>
              <p className="text-gray-300 leading-relaxed">
                I believe in writing clean code, following best practices, and continuously learning new technologies to
                stay at the forefront of web development.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Problem Solver", "Team Player", "Fast Learner", "Detail Oriented", "Creative Thinker"].map((trait) => (
                <Badge key={trait} variant="outline" className="border-blue-500/30 text-blue-400">
                  {trait}
                </Badge>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6 text-center">
                    <item.icon className={`w-8 h-8 ${item.color} mx-auto mb-3`} />
                    <h4 className="font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
