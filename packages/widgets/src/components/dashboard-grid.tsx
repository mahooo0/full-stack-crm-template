"use client"

import * as React from "react"

import { Responsive, WidthProvider } from "react-grid-layout"

import type { WidgetConfig, WidgetLayout } from "../stores/use-dashboard-store"

import { WidgetContainer } from "./widget-container"

import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"

const ResponsiveGridLayout = WidthProvider(Responsive)

interface DashboardGridProps {
  widgets: WidgetConfig[]
  layouts: WidgetLayout[]
  onLayoutChange: (layouts: WidgetLayout[]) => void
  onRemoveWidget?: (id: string) => void
  renderWidget: (widget: WidgetConfig) => React.ReactNode
  isDraggable?: boolean
  isResizable?: boolean
  className?: string
}

export function DashboardGrid({
  widgets,
  layouts,
  onLayoutChange,
  onRemoveWidget,
  renderWidget,
  isDraggable = true,
  isResizable = true,
  className,
}: DashboardGridProps) {
  const responsiveLayouts = React.useMemo(() => {
    const lgLayouts = layouts
    const mdLayouts = layouts.map((l) => ({
      ...l,
      w: Math.min(l.w, 10),
    }))
    const smLayouts = layouts.map((l) => ({
      ...l,
      w: Math.min(l.w, 6),
      x: 0,
    }))
    const xsLayouts = layouts.map((l) => ({
      ...l,
      w: 4,
      x: 0,
    }))

    return {
      lg: lgLayouts,
      md: mdLayouts,
      sm: smLayouts,
      xs: xsLayouts,
    }
  }, [layouts])

  const handleLayoutChange = (_currentLayout: WidgetLayout[], allLayouts: Record<string, WidgetLayout[]>) => {
    if (allLayouts.lg) {
      onLayoutChange(allLayouts.lg)
    }
  }

  return (
    <ResponsiveGridLayout
      className={className || "layout"}
      layouts={responsiveLayouts}
      breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480 }}
      cols={{ lg: 12, md: 10, sm: 6, xs: 4 }}
      rowHeight={60}
      isDraggable={isDraggable}
      isResizable={isResizable}
      onLayoutChange={handleLayoutChange}
      draggableHandle=".drag-handle"
      margin={[16, 16]}
      containerPadding={[0, 0]}
    >
      {widgets.map((widget) => (
        <div key={widget.id}>
          <WidgetContainer
            title={widget.title || widget.type}
            onRemove={onRemoveWidget ? () => onRemoveWidget(widget.id) : undefined}
          >
            {renderWidget(widget)}
          </WidgetContainer>
        </div>
      ))}
    </ResponsiveGridLayout>
  )
}
