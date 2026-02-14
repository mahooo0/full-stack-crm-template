"use client"

import * as React from "react"

import { GripVertical, X } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { Skeleton } from "@workspace/ui/components/skeleton"

interface WidgetContainerProps {
  title: string
  subtitle?: string
  children: React.ReactNode
  onRemove?: () => void
  isLoading?: boolean
  className?: string
}

export function WidgetContainer({
  title,
  subtitle,
  children,
  onRemove,
  isLoading = false,
  className,
}: WidgetContainerProps) {
  return (
    <div className={cn("flex h-full flex-col rounded-lg border bg-card shadow-sm", className)}>
      <div className="drag-handle flex cursor-grab items-center justify-between border-b px-4 py-2 active:cursor-grabbing">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-muted-foreground" />
          <div>
            <h3 className="text-sm font-medium leading-none">{title}</h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
        </div>
        {onRemove && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRemove()
            }}
            className="rounded-sm p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Remove widget"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
      <div className="flex-1 overflow-auto p-4">
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  )
}
