"use client"

import { useState } from "react"

import { Plus, RotateCcw } from "lucide-react"

import { useMe } from "@workspace/hooks"
import { Button } from "@workspace/ui/components/button"
import {
  AddWidgetDialog,
  ChartWidget,
  DashboardGrid,
  StatCard,
  useDashboardStore,
} from "@workspace/widgets"
import type { WidgetConfig } from "@workspace/widgets"

export default function DashboardPage() {
  const [addWidgetOpen, setAddWidgetOpen] = useState(false)
  const { user } = useMe()
  const { widgets, layouts, addWidget, removeWidget, updateLayout, resetDashboard } =
    useDashboardStore()

  const renderWidget = (widget: WidgetConfig) => {
    switch (widget.type) {
      case "stat-card":
        return (
          <StatCard
            title={widget.title || "Metric"}
            value={Math.floor(Math.random() * 1000)}
            change="+12% from last month"
            icon={(widget.props?.icon as string) || "activity"}
            color={(widget.props?.color as string) || "blue"}
          />
        )
      case "chart":
        return <ChartWidget chartType={(widget.props?.chartType as "line" | "bar" | "area") || "line"} />
      case "recent-table":
        return (
          <div className="text-sm text-muted-foreground">
            Recent users table placeholder
          </div>
        )
      default:
        return <div className="text-sm text-muted-foreground">Widget: {widget.type}</div>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back{user ? `, ${user.displayName || user.firstName || user.email}` : ""}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={resetDashboard}>
            <RotateCcw className="mr-2 h-4 w-4" /> Reset
          </Button>
          <Button size="sm" onClick={() => setAddWidgetOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add Widget
          </Button>
        </div>
      </div>

      <DashboardGrid
        widgets={widgets}
        layouts={layouts}
        onLayoutChange={updateLayout}
        onRemoveWidget={removeWidget}
        renderWidget={renderWidget}
      />

      <AddWidgetDialog
        open={addWidgetOpen}
        onOpenChange={setAddWidgetOpen}
        onAddWidget={(type, size) => {
          addWidget(
            { id: `widget-${Date.now()}`, type, title: type },
            size,
          )
        }}
      />
    </div>
  )
}
