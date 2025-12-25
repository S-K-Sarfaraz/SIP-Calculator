"use client"

import * as React from "react"
import { Target, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SliderInput } from "@/components/ui/SliderInput"
import { calculateTargetSIP, formatCurrency } from "@/lib/calculations"
import { motion } from "framer-motion"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"

export function GoalSIPTab() {
  const [targetAmount, setTargetAmount] = React.useState(1000000)
  const [years, setYears] = React.useState(10)
  const [rate, setRate] = React.useState(12)

  const requiredSIP = calculateTargetSIP(targetAmount, rate, years)

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="space-y-2">
            <h3 className="text-lg font-semibold flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Goal Planner
                <InfoHelpButton 
                    title="Goal Planning"
                    description="Calculates how much you need to invest monthly to reach a specific financial goal."
                    guidance={`• Target Amount: The future cost of your goal (e.g., ₹50 Lakhs for Education).
• Reverse calculates the required monthly SIP based on time and return rate.`}
                />
            </h3>
            <p className="text-sm text-muted-foreground">
                How much wealth do you want to create?
            </p>
        </div>

        <SliderInput
          label="Target Goal Amount"
          value={targetAmount}
          onChange={setTargetAmount}
          min={100000}
          max={50000000}
          step={100000}
          unit="₹"
        />
        <SliderInput
          label="Time Period"
          value={years}
          onChange={setYears}
          min={1}
          max={40}
          step={1}
          unit="Yr"
        />
        <SliderInput
          label="Expected Annual Return"
          value={rate}
          onChange={setRate}
          min={1}
          max={30}
          step={0.1}
          unit="%"
        />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 via-background to-background">
            <CardHeader>
                <CardTitle className="text-xl">Plan Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="bg-card/50 p-4 rounded-lg border space-y-2">
                    <p className="text-sm text-muted-foreground">To reach your goal of</p>
                    <p className="text-2xl font-bold text-foreground">{formatCurrency(targetAmount)}</p>
                </div>

                <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Required Monthly SIP</p>
                    <div className="text-4xl font-extrabold text-primary tracking-tight">
                        {formatCurrency(requiredSIP)}
                        <span className="text-base font-normal text-muted-foreground ml-2">/ month</span>
                    </div>
                </div>

                <div className="rounded-md bg-secondary/10 p-4 border border-secondary/20">
                    <div className="flex gap-3">
                        <TrendingUp className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                        <div className="space-y-1">
                            <h4 className="font-semibold text-secondary">Wealth Creation Tip</h4>
                            <p className="text-xs text-muted-foreground">
                                Starting early allows compounding to work in your favor. Increasing your SIP by even 10% annually can help you reach this goal faster.
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
