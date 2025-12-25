export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-6">
      <div className="container mx-auto flex flex-col items-center justify-center gap-2 px-4 text-center text-sm text-muted-foreground md:flex-row md:justify-between">
        <p>© 2025 SIP Mutual Fund Calculator. All rights reserved.</p>
        <p className="text-xs">
          Investments are subject to market risks. Read all scheme related documents carefully.
        </p>
      </div>
    </footer>
  )
}
