"use client"

import * as React from "react"

import {
  Activity,
  BarChart3,
  Calendar,
  FileText,
  Plus,
  Table2,
  Users,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import { cn } from "@workspace/ui/lib/utils"

export interface WidgetOption {
  type: string
  label: string
  description: string
  icon: LucideIcon
  defaultSize: { w: number; h: number; minW?: number; minH?: number }
}

const DEFAULT_WIDGET_OPTIONS: WidgetOption[] = [
  {
    type: "stat-card",
    label: "Stat Card",
    description: "Display a single metric with trend indicator",
    icon: Activity,
    defaultSize: { w: 3, h: 2, minW: 2, minH: 2 },
  },
  {
    type: "chart",
    label: "Chart",
    description: "Line, bar, or area chart visualization",
    icon: BarChart3,
    defaultSize: { w: 6, h: 4, minW: 4, minH: 3 },
  },
  {
    type: "recent-table",
    label: "Recent Table",
    description: "Table showing recent items or activities",
    icon: Table2,
    defaultSize: { w: 6, h: 4, minW: 3, minH: 3 },
  },
  {
    type: "calendar",
    label: "Calendar",
    description: "Mini calendar with event highlights",
    icon: Calendar,
    defaultSize: { w: 4, h: 4, minW: 3, minH: 3 },
  },
  {
    type: "user-list",
    label: "User List",
    description: "List of recent users with avatars",
    icon: Users,
    defaultSize: { w: 4, h: 4, minW: 3, minH: 3 },
  },
  {
    type: "audit-log",
    label: "Audit Log",
    description: "Recent audit events and activities",
    icon: FileText,
    defaultSize: { w: 6, h: 4, minW: 4, minH: 3 },
  },
]

interface AddWidgetDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddWidget: (type: string, defaultSize: { w: number; h: number; minW?: number; minH?: number }) => void
  activeWidgetTypes?: string[]
  availableWidgets?: WidgetOption[]
}

export function AddWidgetDialog({
  open,
  onOpenChange,
  onAddWidget,
  activeWidgetTypes = [],
  availableWidgets = DEFAULT_WIDGET_OPTIONS,
}: AddWidgetDialogProps) {
  const widgetsNotOnDashboard = availableWidgets.filter(
    (w) => !activeWidgetTypes.includes(w.type)
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Widget</DialogTitle>
          <DialogDescription>
            Choose a widget to add to your dashboard.
          </DialogDescription>
        </DialogHeader>

        {widgetsNotOnDashboard.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            All available widgets are already on your dashboard.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {widgetsNotOnDashboard.map((widget) => {
              const Icon = widget.icon
              return (
                <button
                  key={widget.type}
                  onClick={() => {
                    onAddWidget(widget.type, widget.defaultSize)
                    onOpenChange(false)
                  }}
                  className={cn(
                    "group flex flex-col items-center gap-2 rounded-lg border p-4 text-center transition-colors",
                    "hover:border-primary hover:bg-accent"
                  )}
                >
                  <div className="rounded-lg bg-muted p-2 transition-colors group-hover:bg-primary/10">
                    <Icon className="h-8 w-8 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{widget.label}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{widget.description}</p>
                  </div>
                  <div className="mt-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <Plus className="h-4 w-4 text-primary" />
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
