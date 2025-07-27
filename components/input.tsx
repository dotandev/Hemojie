import { useState } from "react"

type Props = {
  type: "emoji-to-text" | "text-to-emoji"
  onResult: (val: string) => void
}

export function InputForm({ type, onResult }: Props) {
  const [input, setInput] = useState("")
  const [locale, setLocale] = useState("en")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const url =
      type === "emoji-to-text"
        ? "https://hemoj.onrender.com/api/emoji"
        : "https://hemoj.onrender.com/api/text"

    const payload =
      type === "emoji-to-text"
        ? { emoji: input, locale }
        : { text: input, locale }

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })

    const data = await res.json()
    onResult(data.text || data.emoji || "[No result]")
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="w-full p-3 rounded-md bg-black border border-gray-700 focus:outline-cyan-500 text-lg"
        placeholder={type === "emoji-to-text" ? "🌸" : "cherry blossom"}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <select
        className="w-full p-3 rounded-md bg-black border border-gray-700 text-white"
        value={locale}
        onChange={(e) => setLocale(e.target.value)}
      >
        <option value="en">English</option>
        <option value="fr">French</option>
        <option value="jp">Japanese</option>
      </select>
      <button
        disabled={loading}
        type="submit"
        className="w-full p-3 bg-cyan-500 hover:bg-cyan-600 rounded-md text-xl font-bold transition"
      >
        {loading ? "Transmitting..." : "Convert"}
      </button>
    </form>
  )
}
