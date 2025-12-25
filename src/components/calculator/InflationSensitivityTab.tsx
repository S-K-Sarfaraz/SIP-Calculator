"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Globe, TrendingUp, AlertTriangle } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { SliderInput } from "@/components/ui/SliderInput"
import { Badge } from "@/components/ui/badge"
import { calculateSIP, calculateRealReturnRate, formatCurrency } from "@/lib/calculations"
import { cn } from "@/lib/utils"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"

export function InflationSensitivityTab() {
  const [investment, setInvestment] = React.useState(10000)
  const [rate, setRate] = React.useState(12)
  const [years, setYears] = React.useState(10)
  const [baseInflation, setBaseInflation] = React.useState(6.0)
  
  // Sensitivity range: -2% to +2% delta
  const [sensitivity, setSensitivity] = React.useState(0)

  const effectiveInflation = baseInflation + sensitivity
  const effectiveRealRate = calculateRealReturnRate(rate, effectiveInflation)
  
  const nominalResult = calculateSIP(investment, rate, years)
  const realResult = calculateSIP(investment, effectiveRealRate, years)
  
  const purchasingPowerLoss = nominalResult.total - realResult.total
  const lossPercentage = ((purchasingPowerLoss / nominalResult.total) * 100).toFixed(1)

  return (
    <div className="space-y-8">
       <div className="grid gap-6 md:grid-cols-2">
          
          <div className="space-y-8">
             <div className="bg-muted/30 p-4 rounded-lg space-y-4">
                 <LabelSection label="Base Assumptions" />
                 <div className="grid grid-cols-2 gap-4">
                    <SliderInput label="SIP Amount" value={investment} onChange={setInvestment} min={1000} max={50000} step={500} unit="₹" />
                    <SliderInput label="Returns" value={rate} onChange={setRate} min={5} max={20} step={0.5} unit="%" />
                    <SliderInput label="Tenure" value={years} onChange={setYears} min={5} max={40} step={1} unit="Yr" />
                    <SliderInput label="Avg Inflation" value={baseInflation} onChange={setBaseInflation} min={3} max={10} step={0.5} unit="%" />
                 </div>
             </div>

             <div className="space-y-4 p-4 border rounded-xl shadow-sm bg-card">
                 <div className="flex items-center justify-between">
                     <h4 className="font-semibold text-primary">Inflation Stress Test</h4>
                     <Badge variant={Math.abs(sensitivity) > 1.5 ? "destructive" : "secondary"}>
                        {sensitivity > 0 ? "+" : ""}{sensitivity}% Variance
                     </Badge>
                 </div>
                 
                 <SliderInput 
                    label="Adjust Inflation (Sensitivity)" 
                    value={sensitivity} 
                    onChange={setSensitivity} 
                    min={-2} 
                    max={2} 
                    step={0.1} 
                    unit="%"
                    className="py-4"
                 />
                 
                 <div className="text-center text-sm font-medium">
                    Effective Inflation: <span className="text-xl text-primary">{effectiveInflation.toFixed(1)}%</span>
                 </div>
             </div>
          </div>

          <div className="space-y-6">
              <Card className="h-full border-0 shadow-lg bg-gradient-to-br from-background to-muted/20">
                  <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                    Inflation Impact Analysis
                    <InfoHelpButton 
                        title="Inflation Sensitivity"
                        description="Shows the 'Real Value' of your money after adjusting for inflation."
                        guidance={`• Inflation eats away purchasing power. 
• A ₹1 Crore corpus in 20 years might only buy what ₹30 Lakhs buys today.
• Adjust the slider to test different inflation rates (Average India Inflation: ~6%).`}
                    />
                </CardTitle>
                      <CardDescription>Purchasing power at {effectiveInflation}% inflation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                      <div>
                          <p className="text-sm text-muted-foreground mb-1">Nominal Maturity Value (On Paper)</p>
                          <p className="text-3xl font-bold text-muted-foreground/70">{formatCurrency(nominalResult.total)}</p>
                      </div>

                      <div className="relative">
                          {sensitivity > 1 && (
                              <motion.div 
                                initial={{ opacity: 0, x: -10 }} 
                                animate={{ opacity: 1, x: 0 }}
                                className="absolute -left-8 top-2"
                              >
                                  <AlertTriangle className="h-6 w-6 text-amber-500" />
                              </motion.div>
                          )}
                          <p className="text-sm text-primary font-medium mb-1">Inflation Adjusted Value (Real Wealth)</p>
                          <p className="text-4xl font-extrabold text-foreground">{formatCurrency(realResult.total)}</p>
                      </div>

                      <div className="pt-6 border-t space-y-2">
                           <div className="flex justify-between text-sm">
                               <span>Purchasing Power Loss</span>
                               <span className="text-red-500 font-bold">-{formatCurrency(purchasingPowerLoss)}</span>
                           </div>
                           <div className="h-2 bg-muted rounded-full overflow-hidden">
                               <div 
                                    className="h-full bg-red-500/60" 
                                    style={{ width: `${lossPercentage}%` }} 
                               />
                           </div>
                           <p className="text-xs text-right text-muted-foreground">{lossPercentage}% of corpus value eroded by inflation</p>
                      </div>
                  </CardContent>
              </Card>
          </div>
       </div>
    </div>
  )
}

function LabelSection({ label }: { label: string }) {
    return <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{label}</h4>
}
