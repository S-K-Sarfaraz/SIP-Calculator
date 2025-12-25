"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AlertCircle, ArrowRight, PauseCircle, PlayCircle, TrendingDown } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { SliderInput } from "@/components/ui/SliderInput"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { calculateSIP, calculatePausedSIP, formatCurrency } from "@/lib/calculations"
import { cn } from "@/lib/utils"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"

export function PauseSIPTab() {
  // State
  const [hasPause, setHasPause] = React.useState(false)
  const [missedMonths, setMissedMonths] = React.useState(3)
  const [pauseType, setPauseType] = React.useState<"Consecutive" | "Random">("Consecutive")
  
  // Base SIP Stats (Simulation uses fixed base or should we duplicate inputs? 
  // Ideally, simulation should inherit from main state, but for "Addon module" standalone feel, 
  // let's give it its own mini-inputs or assume base of ₹10k/12%/10yr for demo if context not shared.
  // BUT the prompt says "Integration Notes: Works with Normal SIP Calculator". 
  // So ideally it should use the global context. 
  // SINCE we don't have a global context provider yet, I will use local defaults for the demo 
  // but showing them as editable "Base Scenario" fields for clarity.)
  
  const [investment, setInvestment] = React.useState(10000)
  const [rate, setRate] = React.useState(12)
  const [years, setYears] = React.useState(10)

  // Calcs
  const baseResult = calculateSIP(investment, rate, years)
  const pausedResult = calculatePausedSIP(investment, rate, years, hasPause ? missedMonths : 0, pauseType)
  
  const difference = baseResult.total - pausedResult.total
  const percentImpact = ((difference / baseResult.total) * 100).toFixed(1)

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Input Section */}
        <div className="space-y-6">
            <div className="rounded-lg border p-4 bg-muted/20 space-y-4">
                <Label className="text-muted-foreground text-xs uppercase tracking-wider">Base Scenario</Label>
                <SliderInput label="Monthly SIP" value={investment} onChange={setInvestment} min={1000} max={100000} step={500} unit="₹" />
                <SliderInput label="Expected Return Rate" value={rate} onChange={setRate} min={1} max={30} step={0.1} unit="%" />
                <SliderInput label="Duration" value={years} onChange={setYears} min={1} max={30} step={1} unit="Yr" />
            </div>

            <Card className="border-l-4 border-l-amber-500 shadow-sm">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <CardTitle className="text-base flex items-center gap-2">
                                Enable SIP Pause Simulation
                                <InfoHelpButton 
                                    title="Pause SIP Simulation"
                                    description="This tool helps you understand the financial impact of pausing or skipping your SIP installments."
                                    guidance={`• Use this to plan for emergencies where you might miss payments.
• 'Consecutive': Reduces corpus significantly. Best for simulating job loss breaks.
• 'Random': Simulates general indiscipline in investing.`}
                                />
                            </CardTitle>
                            <CardDescription>What if you miss a few payments?</CardDescription>
                        </div>
                        <Switch checked={hasPause} onCheckedChange={setHasPause} />
                    </div>
                </CardHeader>
                <AnimatePresence>
                    {hasPause && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }} 
                            animate={{ height: "auto", opacity: 1 }} 
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <CardContent className="space-y-6 pt-0">
                                <SliderInput 
                                    label="Number of Missed Months" 
                                    value={missedMonths} 
                                    onChange={setMissedMonths} 
                                    min={1} 
                                    max={24} 
                                    step={1} 
                                    unit="Mo" 
                                />
                                <div className="space-y-2">
                                    <Label>Pause Pattern</Label>
                                    <Select value={pauseType} onValueChange={(v: any) => setPauseType(v)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Consecutive">Consecutive (Block Pause)</SelectItem>
                                            <SelectItem value="Random">Random (Scattered)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <p className="text-xs text-muted-foreground">
                                        {pauseType === "Consecutive" 
                                            ? "Simulates pausing SIP for a continuous block (e.g. job loss)." 
                                            : "Simulates missing occasional payments over the tenure."}
                                    </p>
                                </div>
                            </CardContent>
                        </motion.div>
                    )}
                </AnimatePresence>
            </Card>
        </div>

        {/* Output Section */}
        <div className="space-y-6">
            <Card className={cn("transition-all duration-300", hasPause ? "border-red-200 bg-red-50/50 dark:bg-red-900/10" : "bg-muted/30")}>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Revised Maturity Value</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-foreground">
                        {formatCurrency(pausedResult.total)}
                    </div>
                    {hasPause && (
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-2 mt-2 text-red-600 dark:text-red-400 font-medium text-sm"
                        >
                            <TrendingDown className="h-4 w-4" />
                            <span>Reduced by {formatCurrency(difference)} ({percentImpact}%)</span>
                        </motion.div>
                    )}
                </CardContent>
            </Card>

            {hasPause && (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid gap-4"
                >
                    <div className="rounded-lg border p-4 bg-background shadow-sm">
                        <h4 className="flex items-center gap-2 font-semibold mb-3">
                            <AlertCircle className="h-4 w-4 text-amber-500" />
                            Recovery Strategy
                        </h4>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                                <p>Increase future SIP by <span className="font-bold">{formatCurrency(Math.round(difference / ((years * 12) - missedMonths - 12)))}/mo</span> to recover.</p>
                            </div>
                            <div className="flex items-start gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                                <p>Or extend your tenure by <span className="font-bold">{Math.ceil(difference / (baseResult.total / (years * 12)))} months</span>.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
      </div>
    </div>
  )
}
