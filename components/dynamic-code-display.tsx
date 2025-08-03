"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface DynamicCodeDisplayProps {
  codeSnippets: string[]
}

export function DynamicCodeDisplay({ codeSnippets }: DynamicCodeDisplayProps) {
  const [currentSnippetIndex, setCurrentSnippetIndex] = useState(0)
  const [displayedCode, setDisplayedCode] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const currentSnippet = codeSnippets[currentSnippetIndex]

    if (isTyping) {
      if (charIndex < currentSnippet.length) {
        const typingTimeout = setTimeout(() => {
          setDisplayedCode((prev) => prev + currentSnippet[charIndex])
          setCharIndex((prev) => prev + 1)
        }, 50) // Typing speed
        return () => clearTimeout(typingTimeout)
      } else {
        const pauseTimeout = setTimeout(() => {
          setIsTyping(false)
          setCharIndex(currentSnippet.length) // Ensure charIndex is at max for deletion
        }, 2000) // Pause before deleting
        return () => clearTimeout(pauseTimeout)
      }
    } else {
      if (charIndex > 0) {
        const deletingTimeout = setTimeout(() => {
          setDisplayedCode((prev) => prev.slice(0, -1))
          setCharIndex((prev) => prev - 1)
        }, 30) // Deletion speed
        return () => clearTimeout(deletingTimeout)
      } else {
        const nextSnippetTimeout = setTimeout(() => {
          setCurrentSnippetIndex((prev) => (prev + 1) % codeSnippets.length)
          setIsTyping(true)
        }, 500) // Pause before next snippet
        return () => clearTimeout(nextSnippetTimeout)
      }
    }
  }, [charIndex, isTyping, currentSnippetIndex, codeSnippets])

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl backdrop-blur-sm border border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>

      {/* Code Preview */}
      <div className="p-6 font-mono text-sm text-white h-full overflow-auto">
        <pre className="whitespace-pre-wrap break-words">
          <code className="language-javascript">
            {displayedCode}
            <motion.span
              className="inline-block w-2 h-4 bg-green-400 align-bottom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 0.8, ease: "easeInOut" }}
            />
          </code>
        </pre>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-4 right-4 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
      <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
      <div className="absolute top-1/2 right-8 w-1 h-1 bg-purple-400 rounded-full animate-bounce"></div>
    </div>
  )
}
