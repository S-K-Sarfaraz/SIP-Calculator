"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calculator, TrendingUp, Globe } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { SliderInput } from "@/components/ui/SliderInput"
import { ResultsDisplay } from "@/components/calculator/ResultsDisplay"
import { calculateSIP, calculateRealReturnRate, calculateStepUpSIP, formatCurrency } from "@/lib/calculations"
import { INFLATION_DATA } from "@/lib/constants"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
// Component Imports
import { GoalSIPTab } from "./GoalSIPTab"
import { LumpSumSIPTab } from "./LumpSumSIPTab"
import { TaxImpactTab } from "./TaxImpactTab"
import { PauseSIPTab } from "./PauseSIPTab"
import { YearlyBreakdownTab } from "./YearlyBreakdownTab"
import { WhatIfTab } from "./WhatIfTab"
import { InflationSensitivityTab } from "./InflationSensitivityTab"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"

export function SIPCalculator() {
  const [activeTab, setActiveTab] = React.useState("normal")
  
  // Normal / Advanced SIP State (We keep this lifted state for the main calculator tab)
  const [investment, setInvestment] = React.useState(5000)
  const [rate, setRate] = React.useState(12)
  const [years, setYears] = React.useState(10)
  const [isStepUpEnabled, setIsStepUpEnabled] = React.useState(false)
  const [stepUpRate, setStepUpRate] = React.useState(10)
  
  // Advanced Inflation State
  const [country, setCountry] = React.useState("India")
  const [inflationRate, setInflationRate] = React.useState(6.0)
  const [isInflationAdjusted, setIsInflationAdjusted] = React.useState(false)

  // Derived Values for Normal SIP
  const nominalResults = isStepUpEnabled
    ? calculateStepUpSIP(investment, rate, years, stepUpRate)
    : calculateSIP(investment, rate, years)

  const realRate = calculateRealReturnRate(rate, inflationRate)
  const realResults = isStepUpEnabled
    ? calculateStepUpSIP(investment, realRate, years, stepUpRate)
    : calculateSIP(investment, realRate, years)

  const displayedResults = isInflationAdjusted ? realResults : nominalResults

  return (
    <div className="w-full max-w-5xl mx-auto p-4 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          SIP Calculator & Planner
        </h1>
        <p className="text-muted-foreground">
          Comprehensive wealth planning with SIP, Step-Up, and Goal Calculators
        </p>
      </div>

      <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-sm overflow-hidden">
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            {/* Mobile/Tablet Dropdown for Navigation */}
            <div className="block lg:hidden w-full">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Select Calculator Mode</label>
              <Select value={activeTab} onValueChange={setActiveTab}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Calculator" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">SIP Calculator</SelectItem>
                  <SelectItem value="goal">Goal Planning</SelectItem>
                  <SelectItem value="lumpsum">Lump Sum + SIP</SelectItem>
                  <SelectItem value="tax">Tax Estimator</SelectItem>
                  <SelectItem value="pause">Pause SIP Simulation</SelectItem>
                  <SelectItem value="table">Yearly Analysis</SelectItem>
                  <SelectItem value="whatif">What-If Scenarios</SelectItem>
                  <SelectItem value="inflation">Inflation Sensitivity</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Desktop Tabs List */}
            <div className="hidden lg:flex justify-center overflow-x-auto pb-2 -mx-6 px-6 sm:mx-0 sm:px-0 sm:pb-0">
              <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
                <TabsTrigger value="normal">SIP Calculator</TabsTrigger>
                <TabsTrigger value="goal">Goal Planning</TabsTrigger>
                <TabsTrigger value="lumpsum">Lump Sum + SIP</TabsTrigger>
                <TabsTrigger value="tax">Tax Estimator</TabsTrigger>
                <TabsTrigger value="pause">Pause SIP</TabsTrigger>
                <TabsTrigger value="table">Yearly View</TabsTrigger>
                <TabsTrigger value="whatif">What-If</TabsTrigger>
                <TabsTrigger value="inflation">Inflation</TabsTrigger>
              </TabsList>
            </div>

            {/* Standard SIP Calculator Tab */}
            <TabsContent value="normal">
               <div className="grid gap-8 lg:grid-cols-2">
                 <div className="space-y-8">
                   
                   <AnimatePresence mode="wait">
                     <motion.div
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className="space-y-6"
                     >
                         <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold">Input Parameters</span>
                            <InfoHelpButton 
                                title="SIP Calculator"
                                description="Calculates the future value of your monthly investments over a period of time."
                                guidance={`• Monthly Investment: The amount you can save every month (e.g., ₹5,000).
• Expected Return: Average annual return from equity MFs (Equity ~12%, Debt ~8%).
• Time Period: Duration of your investment.`}
                            />
                         </div>
                        <SliderInput
                          label="Monthly Investment"
                          value={investment}
                          onChange={setInvestment}
                          min={500}
                          max={100000}
                          step={500}
                          unit="₹"
                        />
                        
                        <div className="flex items-center justify-between rounded-lg border p-4 shadow-sm bg-card/50">
                          <div className="space-y-0.5">
                            <Label className="text-base font-medium">Yearly Step-Up</Label>
                            <p className="text-xs text-muted-foreground">Increase investment annually</p>
                          </div>
                          <Switch checked={isStepUpEnabled} onCheckedChange={setIsStepUpEnabled} />
                        </div>

                        <AnimatePresence>
                          {isStepUpEnabled && (
                            <motion.div
                              initial={{ opacity: 0, height: 0, overflow: "hidden" }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                            >
                               <SliderInput
                                label="Annual Step-Up Percentage"
                                value={stepUpRate}
                                onChange={setStepUpRate}
                                min={1}
                                max={30}
                                step={1}
                                unit="%"
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <SliderInput
                          label="Expected Annual Return Rate"
                          value={rate}
                          onChange={setRate}
                          min={1}
                          max={30}
                          step={0.1}
                          unit="%"
                        />
                        <SliderInput
                          label="Investment Duration"
                          value={years}
                          onChange={setYears}
                          min={1}
                          max={50}
                          step={1}
                          unit="Yr"
                        />
                     </motion.div>
                   </AnimatePresence>
                   
                    {/* Inflation Toggle Section */}
                    <div className="rounded-lg border bg-muted/30 p-4 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-primary font-semibold">
                                <Globe className="h-4 w-4" />
                                <span>Adjust for Inflation?</span>
                            </div>
                            <Switch 
                                checked={isInflationAdjusted} 
                                onCheckedChange={setIsInflationAdjusted} 
                            />
                        </div>
                         <div className="grid gap-2">
                            <Label>Select Country (for inflation data)</Label>
                            <Select value={country} onValueChange={(v) => {
                                setCountry(v);
                                const d = INFLATION_DATA.find((c) => c.country === v);
                                if (d) setInflationRate(d.rate);
                            }}>
                              <SelectTrigger className="bg-background">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {INFLATION_DATA.map((c) => (
                                  <SelectItem key={c.country} value={c.country}>{c.country} ({c.rate}%)</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                         </div>
                    </div>
                 </div>

                 <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <ResultsDisplay {...displayedResults} />
                    <div className="mt-6 pt-6 border-t">
                        <div className="flex justify-between items-center text-sm mb-2">
                             <span className="text-muted-foreground">
                                {isInflationAdjusted ? "Nominal Value (Without Inflation):" : "Inflation Adjusted Value:"}
                             </span>
                             <span className="font-bold text-foreground">
                                {formatCurrency(
                                    isInflationAdjusted ? nominalResults.total : realResults.total
                                )}
                             </span>
                        </div>
                        <p className="text-xs text-muted-foreground text-right">
                            {isInflationAdjusted 
                                ? "Showing real value in today's purchasing power" 
                                : `Based on ${inflationRate}% inflation rate`
                            }
                        </p>
                    </div>
                 </div>
               </div>
            </TabsContent>

            {/* NEW MODULES */}
            <TabsContent value="goal">
                <GoalSIPTab />
            </TabsContent>

            <TabsContent value="lumpsum">
                <LumpSumSIPTab />
            </TabsContent>

            <TabsContent value="tax">
                <TaxImpactTab />
            </TabsContent>

            <TabsContent value="pause">
                <PauseSIPTab />
            </TabsContent>
            
            <TabsContent value="table">
                <YearlyBreakdownTab />
            </TabsContent>
            
            <TabsContent value="whatif">
                <WhatIfTab />
            </TabsContent>
            
            <TabsContent value="inflation">
                <InflationSensitivityTab />
            </TabsContent>

          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}


