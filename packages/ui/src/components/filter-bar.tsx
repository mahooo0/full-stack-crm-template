"use client"

import * as React from "react"

import { Search, X } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"

import { Button } from "./button"
import { Input } from "./input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"

export type FilterType = "text" | "select" | "date-range" | "number-range" | "checkbox"

export interface FilterOption {
  label: string
  value: string
}

export interface FilterConfig {
  key: string
  label: string
  type: FilterType
  placeholder?: string
  options?: FilterOption[]
}

export interface FilterBarProps {
  filters: FilterConfig[]
  values: Record<string, string>
  onChange: (key: string, value: string) => void
  onClear?: () => void
  className?: string
}

export function FilterBar({
  filters,
  values,
  onChange,
  onClear,
  className,
}: FilterBarProps) {
  const hasActiveFilters = Object.values(values).some(v => v !== "")

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {filters.map(filter => (
        <div key={filter.key} className="flex-shrink-0">
          {filter.type === "text" && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={filter.placeholder || filter.label}
                value={values[filter.key] || ""}
                onChange={e => onChange(filter.key, e.target.value)}
                className="h-9 w-[200px] pl-9"
              />
            </div>
          )}

          {filter.type === "select" && (
            <Select
              value={values[filter.key] || ""}
              onValueChange={v => onChange(filter.key, v)}
            >
              <SelectTrigger className="h-9 w-[180px]">
                <SelectValue placeholder={filter.placeholder || filter.label} />
              </SelectTrigger>
              <SelectContent>
                {filter.options?.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      ))}

      {hasActiveFilters && onClear && (
        <Button variant="ghost" size="sm" onClick={onClear} className="h-9">
          <X className="mr-1 h-3 w-3" /> Clear
        </Button>
      )}
    </div>
  )
}
