"use client"

import * as React from "react"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface SliderInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step?: number
  unit?: string
  className?: string
}

export function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  className,
}: SliderInputProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value)
    if (!isNaN(newValue)) {
      // Allow user to type freely, but clamp on blur could be better. 
      // For now, let's update if it's within safety bounds or just pass it 
      // and let parent handle/clamp or clamp here. 
      // Clamping immediately makes typing hard.
      onChange(newValue)
    }
  }

  const handleBlur = () => {
    if (value < min) onChange(min)
    if (value > max) onChange(max)
  }

  const handleSliderChange = (vals: number[]) => {
    onChange(vals[0])
  }

  return (
    <div className={cn("grid gap-4", className)}>
      <div className="flex items-center justify-between">
        <Label className="font-medium text-muted-foreground">{label}</Label>
        <div className="relative w-32">
          <Input
            type="number"
            value={value}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className="h-9 pr-8 text-right font-bold text-primary border-primary/20 focus-visible:ring-primary/30"
          />
          {unit && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-medium">
              {unit}
            </span>
          )}
        </div>
      </div>
      <Slider
        value={[Math.min(Math.max(value, min), max)]}
        onValueChange={handleSliderChange}
        min={min}
        max={max}
        step={step}
        className="[&_[role=slider]]:h-5 [&_[role=slider]]:w-5"
      />
    </div>
  )
}
