"use client"

import * as React from "react"

import { motion, useMotionValue, useTransform, animate } from "framer-motion"
import {
  Activity,
  ArrowDown,
  ArrowUp,
  FileText,
  Shield,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  shield: Shield,
  activity: Activity,
  "file-text": FileText,
}

const COLORS: Record<string, { bg: string; text: string }> = {
  blue: { bg: "bg-blue-50 dark:bg-blue-950/30", text: "text-blue-600 dark:text-blue-400" },
  green: { bg: "bg-green-50 dark:bg-green-950/30", text: "text-green-600 dark:text-green-400" },
  orange: { bg: "bg-orange-50 dark:bg-orange-950/30", text: "text-orange-600 dark:text-orange-400" },
  purple: { bg: "bg-purple-50 dark:bg-purple-950/30", text: "text-purple-600 dark:text-purple-400" },
  red: { bg: "bg-red-50 dark:bg-red-950/30", text: "text-red-600 dark:text-red-400" },
}

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: string
  color?: string
  prefix?: string
  suffix?: string
  className?: string
}

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const motionValue = useMotionValue(0)
  const rounded = useTransform(motionValue, (latest) => {
    if (Number.isInteger(value)) {
      return `${prefix}${Math.round(latest).toLocaleString()}${suffix}`
    }
    return `${prefix}${latest.toFixed(1)}${suffix}`
  })

  React.useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1,
      ease: "easeOut",
    })
    return controls.stop
  }, [value, motionValue])

  return <motion.span>{rounded}</motion.span>
}

export function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon = "activity",
  color = "blue",
  prefix = "",
  suffix = "",
  className,
}: StatCardProps) {
  const Icon = ICONS[icon] || Activity
  const colorConfig = COLORS[color] || COLORS.blue

  const numericValue = typeof value === "number" ? value : parseFloat(value)
  const isNumeric = !isNaN(numericValue)

  const isPositiveChange = change !== undefined && change >= 0
  const changeFormatted = change !== undefined
    ? `${isPositiveChange ? "+" : ""}${change}%`
    : null

  return (
    <div className={cn("flex h-full items-center gap-4", className)}>
      <div className={cn("rounded-lg p-3", colorConfig.bg)}>
        <Icon className={cn("h-6 w-6", colorConfig.text)} />
      </div>
      <div className="flex-1 space-y-1">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold tracking-tight">
          {isNumeric ? (
            <AnimatedNumber value={numericValue} prefix={prefix} suffix={suffix} />
          ) : (
            `${prefix}${value}${suffix}`
          )}
        </p>
        {(changeFormatted || changeLabel) && (
          <div className="flex items-center gap-1">
            {change !== undefined && (
              <>
                {isPositiveChange ? (
                  <TrendingUp className="h-3 w-3 text-green-600" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-600" />
                )}
                <span
                  className={cn(
                    "text-xs font-medium",
                    isPositiveChange ? "text-green-600" : "text-red-600"
                  )}
                >
                  {changeFormatted}
                </span>
              </>
            )}
            {changeLabel && (
              <span className="text-xs text-muted-foreground">{changeLabel}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
