"use client"

import * as React from "react"
import { Calculator, Info } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { SliderInput } from "@/components/ui/SliderInput"
import { calculateTaxLiability, formatCurrency } from "@/lib/calculations"
import { motion } from "framer-motion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"

export function TaxImpactTab() {
  const [profit, setProfit] = React.useState(500000)
  const [type, setType] = React.useState<"ELSS" | "Equity" | "Debt">("Equity")
  const [duration, setDuration] = React.useState("gt1") // gt1 = Greater than 1 year, lt1 = Less than 1

  // Map selection to numeric duration estimate for calculation
  const durationYears = duration === "gt1" ? 2 : 0.5 

  const taxResult = calculateTaxLiability(profit, type, durationYears)

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="space-y-2">
            <h3 className="text-lg font-semibold flex items-center gap-2">
                <Calculator className="h-5 w-5 text-primary" />
                Tax Liability Estimator
                <InfoHelpButton 
                    title="Tax Estimator"
                    description="Estimates the tax tax you will pay on withdrawal (Capital Gains Tax)."
                    guidance={`• Equity Funds held > 1 Year: 10% tax on gains above ₹1 Lakh (LTCG).
• Equity Funds held < 1 Year: 15% tax (STCG).
• Debt Funds: Taxed as per your income slab.`}
                />
            </h3>
            <p className="text-sm text-muted-foreground">
                Estimate tax on your mutual fund withdrawls.
            </p>
        </div>

        <div className="space-y-2">
            <Label>Fund Type</Label>
            <Select value={type} onValueChange={(v: any) => setType(v)}>
                <SelectTrigger>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Equity">Equity Mutual Fund</SelectItem>
                    <SelectItem value="ELSS">ELSS (Tax Saving)</SelectItem>
                    <SelectItem value="Debt">Debt Mutual Fund</SelectItem>
                </SelectContent>
            </Select>
        </div>

        <SliderInput
          label="Total Capital Gains (Profit)"
          value={profit}
          onChange={setProfit}
          min={10000}
          max={5000000}
          step={10000}
          unit="₹"
        />

        <div className="space-y-2">
            <Label>Investment Holding Period</Label>
            <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="lt1">Less than 1 Year (Short Term)</SelectItem>
                    <SelectItem value="gt1">More than 1 Year (Long Term)</SelectItem>
                </SelectContent>
            </Select>
        </div>

        <div className="rounded-md bg-muted p-4 text-sm space-y-2">
            <div className="flex gap-2">
                <Info className="h-4 w-4 text-primary shrink-0" />
                <span className="font-semibold">Current Tax Rules Applied:</span>
            </div>
            <ul className="list-disc list-inside text-muted-foreground pl-2 space-y-1">
                {type === "Equity" && (
                    <>
                        <li>STCG ({"<"}1yr): 15%</li>
                        <li>LTCG ({">"}1yr): 10% on gains above ₹1 Lakh</li>
                    </>
                )}
                {type === "ELSS" && (
                     <>
                        <li>Lock-in period of 3 years applies.</li>
                        <li>LTCG: 10% on gains above ₹1 Lakh</li>
                    </>
                )}
                 {type === "Debt" && (
                     <li>Taxed as per your Income Tax Slab (Assumed 30% for estimation)</li>
                )}
            </ul>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-xl">Tax Estimate</CardTitle>
                <CardDescription>Estimated tax on withdrawal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-4">
                     <div className="flex justify-between items-center p-3 rounded bg-background border">
                        <span className="text-muted-foreground">Short Term Tax</span>
                        <span className="font-mono font-bold">{formatCurrency(taxResult.shortTermTax)}</span>
                     </div>
                     <div className="flex justify-between items-center p-3 rounded bg-background border">
                        <span className="text-muted-foreground">Long Term Tax</span>
                        <span className="font-mono font-bold">{formatCurrency(taxResult.longTermTax)}</span>
                     </div>
                </div>
                
                <div className="pt-4 border-t">
                    <div className="flex justify-between items-center mb-2">
                         <span className="text-lg font-semibold">Total Tax Payable</span>
                         <span className="text-xl font-bold text-destructive">-{formatCurrency(taxResult.totalTax)}</span>
                    </div>
                     <div className="flex justify-between items-center">
                         <span className="text-lg font-semibold">Net Post-Tax Profit</span>
                         <span className="text-2xl font-bold text-emerald-600">{formatCurrency(taxResult.postTaxReturns)}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
