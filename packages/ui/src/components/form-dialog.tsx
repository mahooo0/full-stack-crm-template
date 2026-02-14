"use client"

import * as React from "react"

import type { z, ZodSchema } from "zod"

import { AutoForm, type AutoFormProps } from "./auto-form"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog"

interface FormDialogProps<T extends ZodSchema> extends Omit<AutoFormProps<T>, "onCancel"> {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
}

export function FormDialog<T extends ZodSchema>({
  open,
  onOpenChange,
  title,
  description,
  onSubmit,
  ...formProps
}: FormDialogProps<T>) {
  const handleSubmit = (values: z.infer<T>) => {
    onSubmit(values)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <AutoForm
          {...formProps}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
