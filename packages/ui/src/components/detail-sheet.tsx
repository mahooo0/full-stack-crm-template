"use client"

import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

import { Separator } from "./separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./sheet"

export interface DetailField {
  label: string
  value: React.ReactNode
  className?: string
}

export interface DetailSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  fields: DetailField[]
  side?: "left" | "right"
  footer?: React.ReactNode
}

export function DetailSheet({
  open,
  onOpenChange,
  title,
  description,
  fields,
  side = "right",
  footer,
}: DetailSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>
        <Separator className="my-4" />
        <div className="space-y-4">
          {fields.map((field, i) => (
            <div key={i} className={cn("space-y-1", field.className)}>
              <p className="text-sm font-medium text-muted-foreground">{field.label}</p>
              <div className="text-sm">{field.value || "-"}</div>
            </div>
          ))}
        </div>
        {footer && (
          <>
            <Separator className="my-4" />
            {footer}
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
