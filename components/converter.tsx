"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ResultDisplay } from "./display"
import { InputForm } from "./input"

type ConverterType = "emoji-to-text" | "text-to-emoji"

export function ConverterCard({ type }: { type: ConverterType }) {
  const [result, setResult] = useState("")

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-gray-900 rounded-2xl p-6 shadow-lg border border-cyan-500"
    >
      <h2 className="text-3xl mb-4 font-semibold neon">
        {type === "emoji-to-text" ? "🔁 Emoji → Text" : "🔁 Text → Emoji"}
      </h2>

      <InputForm type={type} onResult={setResult} />

      <ResultDisplay result={result} />
    </motion.div>
  )
}
