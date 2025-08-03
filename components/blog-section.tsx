"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    title: "Mastering React Hooks: A Deep Dive into useState and useEffect",
    date: "July 25, 2025",
    excerpt:
      "Explore the fundamental React Hooks, useState and useEffect, and learn how to leverage them for efficient state management and side effects in your applications.",
    image: "/placeholder.svg?height=200&width=350",
    link: "#", // Placeholder link
  },
  {
    title: "Next.js 15: New Features and Performance Optimizations",
    date: "July 10, 2025",
    excerpt:
      "Discover the exciting new features introduced in Next.js 15, including enhanced caching, improved build times, and new data fetching strategies that boost performance.",
    image: "/placeholder.svg?height=200&width=350",
    link: "#", // Placeholder link
  },
  {
    title: "Building Accessible Web Interfaces with Tailwind CSS",
    date: "June 28, 2025",
    excerpt:
      "Learn how to create inclusive and accessible web designs using Tailwind CSS, focusing on semantic HTML, ARIA attributes, and keyboard navigation best practices.",
    image: "/placeholder.svg?height=200&width=350",
    link: "#", // Placeholder link
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
            My Latest Articles
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Insights, tutorials, and thoughts on web development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-900/50 border-gray-700 hover:border-orange-500/50 transition-all duration-300 h-full flex flex-col">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="text-xl text-white mb-2">{post.title}</CardTitle>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <p className="text-gray-300 mb-4">{post.excerpt}</p>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-orange-400 hover:text-orange-300 justify-start"
                    asChild
                  >
                    <a href={post.link} target="_blank" rel="noopener noreferrer">
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
