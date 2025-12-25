import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { SIPCalculator } from "@/components/calculator/SIPCalculator"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-background to-muted/20 py-8">
        <SIPCalculator />
      </main>
      <Footer />
    </div>
  )
}
