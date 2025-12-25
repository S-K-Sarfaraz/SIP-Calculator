"use client"

import React from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { formatCurrency } from "@/lib/calculations"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ResultsDisplayProps {
  invested: number
  returns: number
  total: number
}

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"]

export function ResultsDisplay({ invested, returns, total }: ResultsDisplayProps) {
  const data = [
    { name: "Invested Amount", value: invested },
    { name: "Est. Returns", value: returns },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <Card className="border-0 shadow-md bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Maturity Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight break-words">
              {formatCurrency(total)}
            </div>
          </CardContent>
        </Card>
        
        <div className="grid gap-3">
           <Card className="border shadow-sm bg-card/60 backdrop-blur-sm">
             <CardHeader className="p-3 pb-1">
                <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Invested Amount</CardTitle>
             </CardHeader>
             <CardContent className="p-3 pt-0">
               <div className="text-xl font-bold text-foreground">{formatCurrency(invested)}</div>
             </CardContent>
           </Card>
           <Card className="border shadow-sm bg-card/60 backdrop-blur-sm">
             <CardHeader className="p-3 pb-1">
                <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Est. Returns</CardTitle>
             </CardHeader>
             <CardContent className="p-3 pt-0">
               <div className="text-xl font-bold text-secondary">+{formatCurrency(returns)}</div>
             </CardContent>
           </Card>
        </div>
      </div>

      <div className="h-[300px] w-full items-center justify-center flex relative">
         <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: any) => formatCurrency(Number(value))}
                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
         </ResponsiveContainer>
         {/* Center Text Overlay */}
         <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-muted-foreground">Total</span>
            <span className="font-bold text-sm">₹</span>
         </div>
      </div>
    </div>
  )
}
