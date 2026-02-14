"use client"

import { useState } from "react"

import { toast } from "sonner"
import { z } from "zod"

import { AutoForm, type FormFieldConfig } from "@workspace/ui/components/auto-form"
import { Button } from "@workspace/ui/components/button"
import { FormDialog } from "@workspace/ui/components/form-dialog"
import { FormSheet } from "@workspace/ui/components/form-sheet"
import { Separator } from "@workspace/ui/components/separator"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="rounded-lg border p-6">{children}</div>
    </div>
  )
}

// -- Schemas --

const registrationSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  phone: z.string().optional(),
  role: z.string().min(1, "Please select a role"),
  department: z.string().min(1, "Please select a department"),
  bio: z.string().optional(),
  notifications: z.boolean().default(true),
  terms: z.boolean().refine((val) => val === true, "You must accept the terms"),
})

const twoColumnSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  website: z.string().url("Invalid URL").or(z.literal("")),
  industry: z.string().min(1, "Select an industry"),
  size: z.string().min(1, "Select company size"),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().min(1, "Select a country"),
  notes: z.string().optional(),
})

const threeColumnSchema = z.object({
  productName: z.string().min(2, "Product name is required"),
  sku: z.string().min(1, "SKU is required"),
  price: z.string().min(1, "Price is required"),
  category: z.string().min(1, "Select a category"),
  brand: z.string().optional(),
  quantity: z.string().min(1, "Quantity is required"),
  status: z.string().min(1, "Select a status"),
  featured: z.boolean().default(false),
  description: z.string().optional(),
})

const dialogSchema = z.object({
  taskName: z.string().min(2, "Task name is required"),
  assignee: z.string().min(1, "Select an assignee"),
  priority: z.string().min(1, "Select a priority"),
  dueDate: z.date().optional(),
  description: z.string().optional(),
})

const sheetSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  role: z.string().min(1, "Select a role"),
  department: z.string().min(1, "Select a department"),
  startDate: z.date().optional(),
  bio: z.string().optional(),
  active: z.boolean().default(true),
})

// -- Field Configs --

const registrationFields: FormFieldConfig[] = [
  { name: "firstName", label: "First Name", type: "text", placeholder: "John" },
  { name: "lastName", label: "Last Name", type: "text", placeholder: "Doe" },
  { name: "email", label: "Email", type: "email", placeholder: "john@company.com" },
  { name: "password", label: "Password", type: "password", placeholder: "Min 8 characters" },
  { name: "phone", label: "Phone", type: "phone", placeholder: "+1 (555) 000-0000" },
  {
    name: "role",
    label: "Role",
    type: "select",
    placeholder: "Select a role",
    options: [
      { label: "Admin", value: "admin" },
      { label: "Manager", value: "manager" },
      { label: "Developer", value: "developer" },
      { label: "Designer", value: "designer" },
    ],
  },
  {
    name: "department",
    label: "Department",
    type: "select",
    placeholder: "Select department",
    options: [
      { label: "Engineering", value: "engineering" },
      { label: "Marketing", value: "marketing" },
      { label: "Sales", value: "sales" },
      { label: "Support", value: "support" },
    ],
  },
  { name: "bio", label: "Bio", type: "textarea", placeholder: "Tell us about yourself..." },
  { name: "notifications", label: "Enable email notifications", type: "switch" },
  { name: "terms", label: "I accept the terms and conditions", type: "checkbox" },
]

const twoColumnFields: FormFieldConfig[] = [
  { name: "companyName", label: "Company Name", type: "text", placeholder: "Acme Inc." },
  { name: "website", label: "Website", type: "text", placeholder: "https://example.com" },
  {
    name: "industry",
    label: "Industry",
    type: "select",
    placeholder: "Select industry",
    options: [
      { label: "Technology", value: "technology" },
      { label: "Finance", value: "finance" },
      { label: "Healthcare", value: "healthcare" },
      { label: "Education", value: "education" },
      { label: "Retail", value: "retail" },
    ],
  },
  {
    name: "size",
    label: "Company Size",
    type: "select",
    placeholder: "Select size",
    options: [
      { label: "1-10", value: "1-10" },
      { label: "11-50", value: "11-50" },
      { label: "51-200", value: "51-200" },
      { label: "201-1000", value: "201-1000" },
      { label: "1000+", value: "1000+" },
    ],
  },
  { name: "address", label: "Address", type: "text", placeholder: "123 Main St" },
  { name: "city", label: "City", type: "text", placeholder: "San Francisco" },
  {
    name: "country",
    label: "Country",
    type: "select",
    placeholder: "Select country",
    options: [
      { label: "United States", value: "us" },
      { label: "United Kingdom", value: "uk" },
      { label: "Germany", value: "de" },
      { label: "France", value: "fr" },
      { label: "Japan", value: "jp" },
    ],
  },
  { name: "notes", label: "Notes", type: "textarea", placeholder: "Additional information..." },
]

const threeColumnFields: FormFieldConfig[] = [
  { name: "productName", label: "Product Name", type: "text", placeholder: "Widget Pro" },
  { name: "sku", label: "SKU", type: "text", placeholder: "WGT-001" },
  { name: "price", label: "Price ($)", type: "number", placeholder: "29.99" },
  {
    name: "category",
    label: "Category",
    type: "select",
    placeholder: "Select category",
    options: [
      { label: "Electronics", value: "electronics" },
      { label: "Clothing", value: "clothing" },
      { label: "Books", value: "books" },
      { label: "Home", value: "home" },
    ],
  },
  { name: "brand", label: "Brand", type: "text", placeholder: "Brand name" },
  { name: "quantity", label: "Quantity", type: "number", placeholder: "100" },
  {
    name: "status",
    label: "Status",
    type: "select",
    placeholder: "Select status",
    options: [
      { label: "Active", value: "active" },
      { label: "Draft", value: "draft" },
      { label: "Archived", value: "archived" },
    ],
  },
  { name: "featured", label: "Featured product", type: "switch" },
  { name: "description", label: "Description", type: "textarea", placeholder: "Product description..." },
]

const dialogFields: FormFieldConfig[] = [
  { name: "taskName", label: "Task Name", type: "text", placeholder: "Design landing page" },
  {
    name: "assignee",
    label: "Assignee",
    type: "select",
    placeholder: "Select assignee",
    options: [
      { label: "Alice Johnson", value: "alice" },
      { label: "Bob Smith", value: "bob" },
      { label: "Charlie Brown", value: "charlie" },
    ],
  },
  {
    name: "priority",
    label: "Priority",
    type: "radio",
    options: [
      { label: "Low", value: "low" },
      { label: "Medium", value: "medium" },
      { label: "High", value: "high" },
    ],
  },
  { name: "dueDate", label: "Due Date", type: "date", placeholder: "Pick a date" },
  { name: "description", label: "Description", type: "textarea", placeholder: "Task details..." },
]

const sheetFields: FormFieldConfig[] = [
  { name: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
  { name: "email", label: "Email", type: "email", placeholder: "john@example.com" },
  {
    name: "role",
    label: "Role",
    type: "select",
    placeholder: "Select role",
    options: [
      { label: "Admin", value: "admin" },
      { label: "Editor", value: "editor" },
      { label: "Viewer", value: "viewer" },
    ],
  },
  {
    name: "department",
    label: "Department",
    type: "select",
    placeholder: "Select department",
    options: [
      { label: "Engineering", value: "engineering" },
      { label: "Design", value: "design" },
      { label: "Marketing", value: "marketing" },
    ],
  },
  { name: "startDate", label: "Start Date", type: "date", placeholder: "Pick a date" },
  { name: "bio", label: "Bio", type: "textarea", placeholder: "Short bio..." },
  { name: "active", label: "Active employee", type: "switch" },
]

export default function FormsPage() {
  const [formDialogOpen, setFormDialogOpen] = useState(false)
  const [formSheetOpen, setFormSheetOpen] = useState(false)

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Forms</h1>
        <p className="text-muted-foreground">
          AutoForm with schema-based validation, multi-column layouts, FormDialog, and FormSheet.
        </p>
      </div>

      <Separator />

      {/* Single Column AutoForm */}
      <Section
        title="AutoForm - User Registration (1 Column)"
        description="A single-column form generated from a Zod schema with all field types."
      >
        <AutoForm
          fields={registrationFields}
          schema={registrationSchema}
          onSubmit={(values) => {
            toast.success("Registration submitted!")
            console.log("Registration values:", values)
          }}
          columns={1}
          submitLabel="Register"
        />
      </Section>

      {/* Two Column AutoForm */}
      <Section
        title="AutoForm - Company Details (2 Columns)"
        description="Two-column layout for wider forms."
      >
        <AutoForm
          fields={twoColumnFields}
          schema={twoColumnSchema}
          onSubmit={(values) => {
            toast.success("Company details saved!")
            console.log("Company values:", values)
          }}
          columns={2}
          submitLabel="Save Company"
          cancelLabel="Reset"
          onCancel={() => toast.info("Form reset")}
        />
      </Section>

      {/* Three Column AutoForm */}
      <Section
        title="AutoForm - Product Entry (3 Columns)"
        description="Three-column layout for dense data entry."
      >
        <AutoForm
          fields={threeColumnFields}
          schema={threeColumnSchema}
          onSubmit={(values) => {
            toast.success("Product created!")
            console.log("Product values:", values)
          }}
          columns={3}
          submitLabel="Create Product"
          cancelLabel="Cancel"
          onCancel={() => toast.info("Cancelled")}
        />
      </Section>

      {/* FormDialog */}
      <Section
        title="FormDialog"
        description="AutoForm rendered inside a modal dialog."
      >
        <Button onClick={() => setFormDialogOpen(true)}>Open Form Dialog</Button>
        <FormDialog
          open={formDialogOpen}
          onOpenChange={setFormDialogOpen}
          title="Create Task"
          description="Fill in the details to create a new task."
          fields={dialogFields}
          schema={dialogSchema}
          onSubmit={(values) => {
            toast.success(`Task created: ${values.taskName}`)
            setFormDialogOpen(false)
          }}
          submitLabel="Create Task"
        />
      </Section>

      {/* FormSheet */}
      <Section
        title="FormSheet"
        description="AutoForm rendered inside a slide-out sheet panel."
      >
        <Button onClick={() => setFormSheetOpen(true)}>Open Form Sheet</Button>
        <FormSheet
          open={formSheetOpen}
          onOpenChange={setFormSheetOpen}
          title="Add Team Member"
          description="Fill in the details to add a new team member."
          fields={sheetFields}
          schema={sheetSchema}
          onSubmit={(values) => {
            toast.success(`Team member added: ${values.name}`)
            setFormSheetOpen(false)
          }}
          submitLabel="Add Member"
          side="right"
        />
      </Section>
    </div>
  )
}
