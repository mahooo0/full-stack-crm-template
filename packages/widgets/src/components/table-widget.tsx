"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

export interface TableWidgetColumn<T = Record<string, unknown>> {
  key: string
  header: string
  render?: (value: unknown, row: T) => React.ReactNode
  className?: string
}

interface TableWidgetProps<T = Record<string, unknown>> {
  data: T[]
  columns: TableWidgetColumn<T>[]
  maxRows?: number
  onRowClick?: (row: T) => void
  emptyMessage?: string
  className?: string
}

export function TableWidget<T extends Record<string, unknown>>({
  data,
  columns,
  maxRows = 5,
  onRowClick,
  emptyMessage = "No data available.",
  className,
}: TableWidgetProps<T>) {
  const displayData = data.slice(0, maxRows)

  return (
    <div className={cn("h-full w-full overflow-auto", className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "px-3 py-2 text-left text-xs font-medium text-muted-foreground",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-3 py-6 text-center text-sm text-muted-foreground"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            displayData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={cn(
                  "border-b last:border-0 transition-colors hover:bg-muted/50",
                  onRowClick && "cursor-pointer"
                )}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-3 py-2", col.className)}>
                    {col.render
                      ? col.render(row[col.key], row)
                      : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      {data.length > maxRows && (
        <div className="border-t px-3 py-2 text-center">
          <span className="text-xs text-muted-foreground">
            Showing {maxRows} of {data.length} items
          </span>
        </div>
      )}
    </div>
  )
}
