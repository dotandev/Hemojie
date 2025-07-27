import { ConverterCard } from "@/components/converter";
import { Title } from "@/components/title";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-6 font-techno">
      <Title />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
        <ConverterCard type="emoji-to-text" />
        <ConverterCard type="text-to-emoji" />
      </div>
    </main>
  )
}
