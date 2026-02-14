"use client"

import * as React from "react"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { cn } from "@workspace/ui/lib/utils"

const SAMPLE_DATA = [
  { name: "Mon", value: 12 },
  { name: "Tue", value: 19 },
  { name: "Wed", value: 15 },
  { name: "Thu", value: 22 },
  { name: "Fri", value: 18 },
  { name: "Sat", value: 9 },
  { name: "Sun", value: 14 },
]

export interface ChartDataPoint {
  name: string
  value: number
  [key: string]: string | number
}

export interface ChartConfig {
  dataKey?: string
  color?: string
  gradientFrom?: string
  gradientTo?: string
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  strokeWidth?: number
  barRadius?: number
}

interface ChartWidgetProps {
  data?: ChartDataPoint[]
  chartType?: "line" | "bar" | "area"
  config?: ChartConfig
  color?: string
  className?: string
}

export function ChartWidget({
  data = SAMPLE_DATA,
  chartType = "line",
  config = {},
  color = "#6366f1",
  className,
}: ChartWidgetProps) {
  const {
    dataKey = "value",
    showGrid = true,
    showXAxis = true,
    showYAxis = true,
    showTooltip = true,
    strokeWidth = 2,
    barRadius = 4,
    gradientFrom,
    gradientTo,
  } = config

  const chartColor = config.color || color
  const gradientId = `gradient-${chartType}-${chartColor.replace("#", "")}`

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 5, right: 10, bottom: 5, left: 0 },
    }

    const gridElement = showGrid ? (
      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
    ) : null

    const xAxisElement = showXAxis ? (
      <XAxis
        dataKey="name"
        className="text-xs"
        tick={{ fontSize: 11 }}
        tickLine={false}
        axisLine={false}
      />
    ) : null

    const yAxisElement = showYAxis ? (
      <YAxis
        className="text-xs"
        tick={{ fontSize: 11 }}
        tickLine={false}
        axisLine={false}
        width={30}
      />
    ) : null

    const tooltipElement = showTooltip ? (
      <Tooltip
        contentStyle={{
          backgroundColor: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          borderRadius: "6px",
          fontSize: "12px",
        }}
      />
    ) : null

    switch (chartType) {
      case "bar":
        return (
          <BarChart {...commonProps}>
            {gridElement}
            {xAxisElement}
            {yAxisElement}
            {tooltipElement}
            <Bar
              dataKey={dataKey}
              fill={chartColor}
              radius={[barRadius, barRadius, 0, 0]}
            />
          </BarChart>
        )

      case "area":
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={gradientFrom || chartColor}
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor={gradientTo || chartColor}
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            {gridElement}
            {xAxisElement}
            {yAxisElement}
            {tooltipElement}
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={chartColor}
              strokeWidth={strokeWidth}
              fill={`url(#${gradientId})`}
            />
          </AreaChart>
        )

      default:
        return (
          <LineChart {...commonProps}>
            {gridElement}
            {xAxisElement}
            {yAxisElement}
            {tooltipElement}
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={chartColor}
              strokeWidth={strokeWidth}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2 }}
            />
          </LineChart>
        )
    }
  }

  return (
    <div className={cn("h-full w-full", className)}>
      <ResponsiveContainer width="100%" height="100%">
        {renderChart()}
      </ResponsiveContainer>
    </div>
  )
}
