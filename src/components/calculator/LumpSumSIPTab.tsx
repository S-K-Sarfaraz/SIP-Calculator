"use client"

import * as React from "react"
import { Wallet, PieChart as PieChartIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SliderInput } from "@/components/ui/SliderInput"
import { calculateLumpSumSIP, formatCurrency } from "@/lib/calculations"
import { motion } from "framer-motion"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"

export function LumpSumSIPTab() {
  const [lumpsum, setLumpsum] = React.useState(100000)
  const [sipAmount, setSipAmount] = React.useState(5000)
  const [years, setYears] = React.useState(10)
  const [rate, setRate] = React.useState(12)

  const result = calculateLumpSumSIP(lumpsum, sipAmount, rate, years)

  const chartData = [
    { name: "Lump Sum Invested", value: lumpsum },
    { name: "SIP Invested", value: result.invested - lumpsum },
    { name: "Est. Returns", value: result.returns },
  ]

  const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-5)"]

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="space-y-2">
            <h3 className="text-lg font-semibold flex items-center gap-2">
                <Wallet className="h-5 w-5 text-primary" />
                Combined Investment
                <InfoHelpButton 
                    title="Lump Sum + SIP"
                    description="Calculates returns when you invest a one-time amount AND start a monthly SIP."
                    guidance={`• Ideal for when you get a bonus (Lump Sum) but also want to continue regular investing.
• Combining both accelerates wealth creation significantly.`}
                />
            </h3>
            <p className="text-sm text-muted-foreground">
                Calculate returns for one-time plus monthly investments.
            </p>
        </div>

        <SliderInput
          label="Lump Sum Amount"
          value={lumpsum}
          onChange={setLumpsum}
          min={5000}
          max={5000000}
          step={5000}
          unit="₹"
        />
        <SliderInput
          label="Monthly SIP Amount"
          value={sipAmount}
          onChange={setSipAmount}
          min={500}
          max={100000}
          step={500}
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
         <Card className="border-0 shadow-lg bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-xl">Maturity Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="text-center p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <p className="text-sm font-medium text-muted-foreground">Total Maturity Value</p>
                    <p className="text-3xl font-bold text-primary">{formatCurrency(result.total)}</p>
                </div>
                
                <div className="h-[200px] w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey="value"
                                stroke="none"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip 
                                formatter={(value: any) => formatCurrency(Number(value))}
                                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    {/* Legend */}
                    <div className="flex flex-wrap justify-center gap-3 text-xs mt-2">
                        {chartData.map((item, i) => (
                            <div key={item.name} className="flex items-center gap-1">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                <span className="text-muted-foreground">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg border bg-background">
                        <p className="text-xs text-muted-foreground">Total Invested</p>
                        <p className="font-semibold">{formatCurrency(result.invested)}</p>
                    </div>
                     <div className="p-3 rounded-lg border bg-background">
                        <p className="text-xs text-muted-foreground">Total Returns</p>
                        <p className="font-semibold text-emerald-600">{formatCurrency(result.returns)}</p>
                    </div>
                </div>
            </CardContent>
         </Card>
      </motion.div>
    </div>
  )
}
