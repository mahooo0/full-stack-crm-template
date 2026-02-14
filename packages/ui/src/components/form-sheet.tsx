"use client"

import * as React from "react"

import type { z, ZodSchema } from "zod"

import { AutoForm, type AutoFormProps } from "./auto-form"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./sheet"

interface FormSheetProps<T extends ZodSchema> extends Omit<AutoFormProps<T>, "onCancel"> {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  side?: "top" | "right" | "bottom" | "left"
}

export function FormSheet<T extends ZodSchema>({
  open,
  onOpenChange,
  title,
  description,
  side = "right",
  onSubmit,
  ...formProps
}: FormSheetProps<T>) {
  const handleSubmit = (values: z.infer<T>) => {
    onSubmit(values)
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={side} className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>
        <div className="mt-6">
          <AutoForm
            {...formProps}
            onSubmit={handleSubmit}
            onCancel={() => onOpenChange(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
