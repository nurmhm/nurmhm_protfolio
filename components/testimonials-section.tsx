"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Nur is an exceptional frontend developer. His ability to translate complex designs into pixel-perfect, responsive UIs is truly impressive. He's a great communicator and a valuable asset to any team.",
    name: "Jane Doe",
    title: "Product Manager",
    company: "Tech Solutions Inc.",
    avatar: "/placeholder.svg?height=64&width=64",
  },
  {
    quote:
      "Working with Nur was a fantastic experience. He consistently delivered high-quality code, optimized for performance, and always went the extra mile to ensure user satisfaction. Highly recommended!",
    name: "John Smith",
    title: "Lead Backend Engineer",
    company: "Global Innovations",
    avatar: "/placeholder.svg?height=64&width=64",
  },
  {
    quote:
      "Nur's expertise in React and Next.js is evident in the robust and scalable applications he builds. He's proactive, detail-oriented, and a pleasure to collaborate with. A true professional.",
    name: "Emily White",
    title: "UI/UX Designer",
    company: "Creative Studio",
    avatar: "/placeholder.svg?height=64&width=64",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
            What My Clients Say
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Kind words from those I've had the pleasure to work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-800/50 border-gray-700 hover:border-pink-500/50 transition-all duration-300 h-full flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col justify-between">
                  <Quote className="w-8 h-8 text-pink-400 mb-4" />
                  <p className="text-gray-300 leading-relaxed mb-6 flex-1">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-pink-500"
                    />
                    <div>
                      <p className="font-bold text-white">{testimonial.name}</p>
                      <p className="text-sm text-gray-400">
                        {testimonial.title}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
