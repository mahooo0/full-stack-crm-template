"use client"

import * as React from "react"

import { zodResolver } from "@hookform/resolvers/zod"
import { CalendarIcon, Eye, EyeOff } from "lucide-react"
import { useForm } from "react-hook-form"
import type { z, ZodSchema } from "zod"

import { cn } from "@workspace/ui/lib/utils"

import { Button } from "./button"
import { Calendar } from "./calendar"
import { Checkbox } from "./checkbox"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form"
import { Input } from "./input"
import { PasswordInput } from "./password-input"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { RadioGroup, RadioGroupItem } from "./radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"
import { Switch } from "./switch"
import { Textarea } from "./textarea"

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "switch"
  | "radio"
  | "date"
  | "phone"
  | "combobox"

export interface SelectOption {
  label: string
  value: string
}

export interface FormFieldConfig {
  name: string
  label: string
  type: FieldType
  placeholder?: string
  description?: string
  options?: SelectOption[]
  disabled?: boolean
  className?: string
}

export interface AutoFormProps<T extends z.ZodType> {
  fields: FormFieldConfig[]
  schema: T
  onSubmit: (values: z.infer<T>) => void
  defaultValues?: Partial<z.infer<T>>
  isLoading?: boolean
  submitText?: string
  columns?: 1 | 2 | 3
  className?: string
  footer?: React.ReactNode
  cancelLabel?: string
  onCancel?: () => void
}

export function AutoForm<T extends ZodSchema>({
  fields,
  schema,
  onSubmit,
  defaultValues,
  isLoading = false,
  submitText = "Submit",
  columns = 1,
  className,
  footer,
  cancelLabel = "Cancel",
  onCancel,
}: AutoFormProps<T>) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as Record<string, unknown>,
  })

  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={cn("space-y-6", className)}>
        <div className={cn("grid gap-4", gridCols[columns])}>
          {fields.map((fieldConfig) => (
            <AutoFormField key={fieldConfig.name} config={fieldConfig} control={form.control} />
          ))}
        </div>

        {footer ? (
          footer
        ) : (
          <div className="flex justify-end gap-3">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
                {cancelLabel}
              </Button>
            )}
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Loading..." : submitText}
            </Button>
          </div>
        )}
      </form>
    </Form>
  )
}

function AutoFormField({
  config,
  control,
}: {
  config: FormFieldConfig
  control: ReturnType<typeof useForm>["control"]
}) {
  return (
    <FormField
      control={control}
      name={config.name}
      render={({ field }) => (
        <FormItem className={config.className}>
          {config.type !== "checkbox" && config.type !== "switch" && (
            <FormLabel>{config.label}</FormLabel>
          )}
          <FormControl>
            <FieldRenderer config={config} field={field} />
          </FormControl>
          {config.description && <FormDescription>{config.description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

function FieldRenderer({
  config,
  field,
}: {
  config: FormFieldConfig
  field: Record<string, unknown>
}) {
  const [showPassword, setShowPassword] = React.useState(false)
  const [comboboxOpen, setComboboxOpen] = React.useState(false)
  const [comboboxSearch, setComboboxSearch] = React.useState("")

  switch (config.type) {
    case "text":
    case "email":
    case "phone":
      return (
        <Input
          type={config.type === "email" ? "email" : config.type === "phone" ? "tel" : "text"}
          placeholder={config.placeholder}
          disabled={config.disabled}
          {...field}
        />
      )

    case "number":
      return (
        <Input
          type="number"
          placeholder={config.placeholder}
          disabled={config.disabled}
          {...field}
          onChange={(e) => {
            const onChange = field.onChange as (value: number | string) => void
            const val = e.target.value
            onChange(val === "" ? "" : Number(val))
          }}
        />
      )

    case "password":
      return (
        <PasswordInput
          placeholder={config.placeholder}
          disabled={config.disabled}
          {...field}
        />
      )

    case "textarea":
      return (
        <Textarea
          placeholder={config.placeholder}
          disabled={config.disabled}
          rows={4}
          {...field}
        />
      )

    case "select":
      return (
        <Select
          onValueChange={field.onChange as (v: string) => void}
          value={field.value as string}
          disabled={config.disabled}
        >
          <SelectTrigger>
            <SelectValue placeholder={config.placeholder || "Select..."} />
          </SelectTrigger>
          <SelectContent>
            {config.options?.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )

    case "checkbox":
      return (
        <div className="flex items-center gap-2">
          <Checkbox
            checked={field.value as boolean}
            onCheckedChange={field.onChange as (v: boolean) => void}
            disabled={config.disabled}
          />
          <span className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            {config.label}
          </span>
        </div>
      )

    case "switch":
      return (
        <div className="flex items-center justify-between rounded-lg border p-3">
          <span className="text-sm font-medium">{config.label}</span>
          <Switch
            checked={field.value as boolean}
            onCheckedChange={field.onChange as (v: boolean) => void}
            disabled={config.disabled}
          />
        </div>
      )

    case "radio":
      return (
        <RadioGroup
          onValueChange={field.onChange as (v: string) => void}
          value={field.value as string}
          disabled={config.disabled}
          className="space-y-2"
        >
          {config.options?.map((opt) => (
            <div key={opt.value} className="flex items-center space-x-2">
              <RadioGroupItem value={opt.value} id={`${config.name}-${opt.value}`} />
              <label
                htmlFor={`${config.name}-${opt.value}`}
                className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {opt.label}
              </label>
            </div>
          ))}
        </RadioGroup>
      )

    case "date":
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !field.value && "text-muted-foreground"
              )}
              disabled={config.disabled}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {field.value
                ? new Date(field.value as string).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : config.placeholder || "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={field.value ? new Date(field.value as string) : undefined}
              onSelect={field.onChange as (date: Date | undefined) => void}
            />
          </PopoverContent>
        </Popover>
      )

    case "combobox": {
      const filteredOptions = config.options?.filter((opt) =>
        opt.label.toLowerCase().includes(comboboxSearch.toLowerCase())
      )
      const selectedOption = config.options?.find((opt) => opt.value === field.value)

      return (
        <Popover open={comboboxOpen} onOpenChange={setComboboxOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={comboboxOpen}
              className={cn(
                "w-full justify-between font-normal",
                !field.value && "text-muted-foreground"
              )}
              disabled={config.disabled}
            >
              {selectedOption ? selectedOption.label : config.placeholder || "Select..."}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ml-2 h-4 w-4 shrink-0 opacity-50"
              >
                <path d="m7 15 5 5 5-5" />
                <path d="m7 9 5-5 5 5" />
              </svg>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0" align="start">
            <div className="p-2">
              <Input
                placeholder="Search..."
                value={comboboxSearch}
                onChange={(e) => setComboboxSearch(e.target.value)}
                className="h-8"
              />
            </div>
            <div className="max-h-60 overflow-y-auto p-1">
              {filteredOptions && filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={cn(
                      "flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent",
                      field.value === opt.value && "bg-accent"
                    )}
                    onClick={() => {
                      const onChange = field.onChange as (v: string) => void
                      onChange(opt.value)
                      setComboboxOpen(false)
                      setComboboxSearch("")
                    }}
                  >
                    {opt.label}
                    {field.value === opt.value && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ml-auto h-4 w-4"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </button>
                ))
              ) : (
                <p className="px-2 py-4 text-center text-sm text-muted-foreground">
                  No results found.
                </p>
              )}
            </div>
          </PopoverContent>
        </Popover>
      )
    }

    default:
      return (
        <Input
          placeholder={config.placeholder}
          disabled={config.disabled}
          {...field}
        />
      )
  }
}
