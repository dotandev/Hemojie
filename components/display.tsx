import { motion } from "framer-motion"

export function ResultDisplay({ result }: { result: string }) {
  if (!result) return null

  return (
    <motion.div
      className="mt-6 p-4 border border-cyan-500 rounded-lg text-center text-2xl bg-black"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <p className="text-white font-bold tracking-wide">
        💬 Result: <span className="text-cyan-400">{result}</span>
      </p>
    </motion.div>
  )
}
