"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ArrowLeftRight, TrendingUp, Clock, DollarSign } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SliderInput } from "@/components/ui/SliderInput"
import { Badge } from "@/components/ui/badge"
import { calculateSIP, formatCurrency } from "@/lib/calculations"
import { cn } from "@/lib/utils"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"

export function WhatIfTab() {
  // Base State
  const [baseInvestment, setBaseInvestment] = React.useState(10000)
  const [baseYears, setBaseYears] = React.useState(10)
  const [baseRate, setBaseRate] = React.useState(12)

  // Modifiers
  const [addedSIP, setAddedSIP] = React.useState(0)
  const [addedYears, setAddedYears] = React.useState(0)

  // Calculations
  const baseResult = calculateSIP(baseInvestment, baseRate, baseYears)
  const newResult = calculateSIP(baseInvestment + addedSIP, baseRate, baseYears + addedYears)
  
  const diff = newResult.total - baseResult.total
  const isPositive = diff >= 0

  return (
    <div className="space-y-8">
       <div className="grid gap-6 lg:grid-cols-2">
         {/* Controls */}
         <div className="space-y-6">
            <Card className="bg-muted/30 border-dashed">
                <CardHeader className="pb-2">
                    <CardTitle className="text-base">Base Scenario</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                    <SliderInput 
                        label="SIP Amount" 
                        value={baseInvestment} 
                        onChange={setBaseInvestment} 
                        min={1000} 
                        max={100000} 
                        step={500} 
                        unit="₹" 
                    />
                    <SliderInput 
                        label="Duration" 
                        value={baseYears} 
                        onChange={setBaseYears} 
                        min={1} 
                        max={40} 
                        step={1} 
                        unit="Yr" 
                    />
                    <SliderInput 
                        label="Return Rate" 
                        value={baseRate} 
                        onChange={setBaseRate} 
                        min={1} 
                        max={30} 
                        step={0.1} 
                        unit="%" 
                    />
                    <div className="pt-2 border-t flex justify-between items-center">
                        <span className="text-sm font-medium text-muted-foreground">Original Maturity:</span>
                        <span className="font-bold text-primary">{formatCurrency(baseResult.total)}</span>
                    </div>
                </CardContent>
            </Card>
            
            <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Modify Parameters
                </h4>
                <div className="grid grid-cols-2 gap-3">
                    <Button variant={addedSIP === 1000 ? "default" : "outline"} onClick={() => setAddedSIP(prev => prev + 1000)} className="justify-start">
                        + ₹1,000 SIP
                    </Button>
                    <Button variant={addedSIP === -1000 ? "destructive" : "outline"} onClick={() => setAddedSIP(prev => prev - 1000)} className="justify-start">
                        - ₹1,000 SIP
                    </Button>
                    <Button variant={addedYears === 2 ? "default" : "outline"} onClick={() => setAddedYears(prev => prev + 2)} className="justify-start">
                        + 2 Years Tenure
                    </Button>
                     <Button variant={addedYears === -2 ? "destructive" : "outline"} onClick={() => setAddedYears(prev => prev - 2)} className="justify-start">
                        - 2 Years Tenure
                    </Button>
                </div>
                
                <div className="flex justify-end">
                    <Button variant="ghost" size="sm" onClick={() => { setAddedSIP(0); setAddedYears(0) }} className="text-muted-foreground">
                        Reset Changes
                    </Button>
                </div>
            </div>
         </div>

         {/* Comparison */}
         <div className="space-y-4">
             <Card className="h-full flex flex-col justify-center border-2 border-primary/20 overflow-hidden relative">
                 <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ArrowLeftRight className="h-32 w-32" />
                 </div>
                 <CardHeader>
                     <CardTitle className="flex items-center gap-2">
                        Impact Analysis
                        <InfoHelpButton 
                            title="What-If Scenarios"
                            description="Compare your current plan with a modified scenario."
                            guidance={`• Use the buttons to quickly Add/Remove SIP amounts or Tenure.
• See exactly how much EXTRA wealth you create by small increases.
• Example: Increasing SIP by just ₹1000 can have huge long-term effects.`}
                        />
                     </CardTitle>
                     <CardDescription>
                        Scenario: SIP {addedSIP >= 0 ? "+" : ""}{addedSIP} & Tenure {addedYears >= 0 ? "+" : ""}{addedYears} Yr
                     </CardDescription>
                 </CardHeader>
                 <CardContent className="space-y-6 relative z-10">
                     <div className="flex items-end justify-between">
                         <div className="space-y-1">
                             <p className="text-sm text-muted-foreground">New Maturity Value</p>
                             <p className="text-4xl font-extrabold text-primary tracking-tight">
                                {formatCurrency(newResult.total)}
                             </p>
                         </div>
                     </div>

                     <div className="rounded-lg bg-card border p-4 flex items-center gap-4">
                         <div className={cn("p-2 rounded-full", isPositive ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600")}>
                             {isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingUp className="h-5 w-5 rotate-180" />}
                         </div>
                         <div>
                             <p className="text-sm font-medium">Difference from Base</p>
                             <p className={cn("text-lg font-bold", isPositive ? "text-emerald-600" : "text-red-600")}>
                                {isPositive ? "+" : ""}{formatCurrency(diff)}
                             </p>
                         </div>
                     </div>
                 </CardContent>
             </Card>
         </div>
       </div>
    </div>
  )
}
