import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { Calculator } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="rounded-lg bg-gradient-to-br from-primary to-secondary p-1.5 text-primary-foreground">
             <Calculator className="h-5 w-5" />
          </div>
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">SIP Calculator</span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
