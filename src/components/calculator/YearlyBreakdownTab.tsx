"use client"

import * as React from "react"
import { Download, ChevronsUpDown, ArrowUp, ArrowDown } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { SliderInput } from "@/components/ui/SliderInput"
import { InfoHelpButton } from "@/components/ui/InfoHelpButton"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { generateYearlyBreakdown, formatCurrency, YearlyBreakdown } from "@/lib/calculations"
import { cn } from "@/lib/utils"

export function YearlyBreakdownTab() {
  const [investment, setInvestment] = React.useState(10000)
  const [rate, setRate] = React.useState(12)
  const [years, setYears] = React.useState(10)
  const [stepUp, setStepUp] = React.useState(10)
  const [useStepUp, setUseStepUp] = React.useState(true)

  const data = React.useMemo(() => 
    generateYearlyBreakdown(investment, rate, years, useStepUp ? stepUp : 0),
    [investment, rate, years, stepUp, useStepUp]
  )

  const handleDownloadCSV = () => {
    const headers = ["Year", "Monthly SIP", "Total Invested", "Portfolio Value"]
    const rows = data.map(d => [d.year, d.sipAmount, d.invested, d.value].join(","))
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n")
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", "sip_breakdown.csv")
    document.body.appendChild(link)
    link.click()
  }

  return (
    <div className="space-y-8">
      {/* 1. Header & Controls */}
      <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-start gap-2">
                <div>
                   <h3 className="text-lg font-semibold flex items-center gap-2">
                        Yearly Growth Analysis
                        <InfoHelpButton 
                            title="Yearly Breakdown"
                            description="Shows a detailed year-by-year progression of your investment corpus."
                            guidance={`• Use this table to track how compounding works over time.
• 'Invested' is your money. 'Value' is what it grows to.
• Enable 'Step-Up' to see the impact of increasing your SIP annually.`}
                        />
                   </h3>
                   <p className="text-sm text-muted-foreground">Adjust inputs to see how your money grows year over year.</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleDownloadCSV} className="gap-2">
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 bg-card p-6 rounded-xl border shadow-sm">
              <SliderInput 
                  label="Monthly Investment" 
                  value={investment} 
                  onChange={setInvestment} 
                  min={500} 
                  max={100000} 
                  step={500} 
                  unit="₹" 
                  className="mb-0"
              />
              <SliderInput 
                  label="Duration" 
                  value={years} 
                  onChange={setYears} 
                  min={5} 
                  max={50} 
                  step={1} 
                  unit="Yr" 
                  className="mb-0"
              />
              <SliderInput 
                  label="Expected Return" 
                  value={rate} 
                  onChange={setRate} 
                  min={5} 
                  max={30} 
                  step={0.5} 
                  unit="%" 
                  className="mb-0"
              />
              
              <div className="flex items-center justify-between pt-4 border-t col-span-full md:col-span-1">
                   <div className="space-y-0.5">
                        <span className="text-sm font-medium">Annual Step-Up</span>
                        <p className="text-xs text-muted-foreground">Increase SIP amount yearly</p>
                   </div>
                   <Switch checked={useStepUp} onCheckedChange={setUseStepUp} />
              </div>

              {useStepUp && (
                   <SliderInput 
                        label="Step-Up Percentage" 
                        value={stepUp} 
                        onChange={setStepUp} 
                        min={1} 
                        max={20} 
                        step={1} 
                        unit="%" 
                        className="mb-0 md:col-span-2 lg:col-span-1"
                   />
              )}
          </div>
      </div>

      {/* 2. Chart Section (NEW) */}
      <Card>
           <CardContent className="p-6">
                <div className="h-[300px] w-full">
                     <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                <XAxis 
                                    dataKey="year" 
                                    tickLine={false} 
                                    axisLine={false} 
                                    tickMargin={10} 
                                    tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                                    label={{ value: "Year", position: "insideBottomRight", offset: -5, fill: "var(--muted-foreground)" }}
                                />
                                <YAxis 
                                    tickLine={false} 
                                    axisLine={false} 
                                    tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`} 
                                    tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                                />
                                <Tooltip 
                                    formatter={(value: any) => formatCurrency(Number(value))}
                                    contentStyle={{ borderRadius: "8px", border: "1px solid var(--border)", boxShadow: "0 4px 12px -2px rgb(0 0 0 / 0.1)" }}
                                    labelStyle={{ fontWeight: "bold", color: "var(--foreground)" }}
                                />
                                <Legend verticalAlign="top" height={36}/>
                                <Area 
                                    type="monotone" 
                                    dataKey="invested" 
                                    name="Total Invested" 
                                    stroke="var(--chart-2)" 
                                    fillOpacity={1} 
                                    fill="url(#colorInvested)" 
                                    strokeWidth={2}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="value" 
                                    name="Portfolio Value" 
                                    stroke="var(--chart-1)" 
                                    fillOpacity={1} 
                                    fill="url(#colorValue)" 
                                    strokeWidth={2}
                                />
                          </AreaChart>
                     </ResponsiveContainer>
                </div>
           </CardContent>
      </Card>

      {/* 3. Table Section */}
      <div className="rounded-md border overflow-hidden">
        <div className="max-h-[400px] overflow-auto relative scrollbar-thin scrollbar-thumb-muted">
            <Table>
            <TableHeader className="bg-muted/50 sticky top-0 z-10 backdrop-blur-sm">
                <TableRow>
                <TableHead className="w-[100px]">Year</TableHead>
                <TableHead>Monthly SIP</TableHead>
                <TableHead>Total Invested</TableHead>
                <TableHead className="text-right">Portfolio Value</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((row) => (
                <TableRow key={row.year} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium">Year {row.year}</TableCell>
                    <TableCell>{formatCurrency(row.sipAmount)}</TableCell>
                    <TableCell>{formatCurrency(row.invested)}</TableCell>
                    <TableCell className="text-right font-bold text-primary">
                        {formatCurrency(row.value)}
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </div>
      </div>
    </div>
  )
}

