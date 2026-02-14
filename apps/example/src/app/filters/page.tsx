"use client"

import { useState } from "react"

import {
  FilterBar,
  type FilterConfig,
} from "@workspace/ui/components/filter-bar"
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

const userFilters: FilterConfig[] = [
  { key: "search", label: "Search", type: "text", placeholder: "Search users..." },
  {
    key: "role",
    label: "Role",
    type: "select",
    placeholder: "All roles",
    options: [
      { label: "Admin", value: "admin" },
      { label: "Manager", value: "manager" },
      { label: "Developer", value: "developer" },
      { label: "Designer", value: "designer" },
    ],
  },
  {
    key: "status",
    label: "Status",
    type: "select",
    placeholder: "All statuses",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
      { label: "Pending", value: "pending" },
    ],
  },
  {
    key: "department",
    label: "Department",
    type: "select",
    placeholder: "All departments",
    options: [
      { label: "Engineering", value: "engineering" },
      { label: "Marketing", value: "marketing" },
      { label: "Design", value: "design" },
      { label: "Sales", value: "sales" },
      { label: "Support", value: "support" },
    ],
  },
]

const productFilters: FilterConfig[] = [
  { key: "search", label: "Search", type: "text", placeholder: "Search products..." },
  {
    key: "category",
    label: "Category",
    type: "select",
    placeholder: "All categories",
    options: [
      { label: "Electronics", value: "electronics" },
      { label: "Clothing", value: "clothing" },
      { label: "Books", value: "books" },
      { label: "Home & Garden", value: "home" },
    ],
  },
  {
    key: "availability",
    label: "Availability",
    type: "select",
    placeholder: "All",
    options: [
      { label: "In Stock", value: "in-stock" },
      { label: "Out of Stock", value: "out-of-stock" },
      { label: "Pre-order", value: "pre-order" },
    ],
  },
]

const minimalFilters: FilterConfig[] = [
  { key: "search", label: "Search", type: "text", placeholder: "Quick search..." },
  {
    key: "sort",
    label: "Sort By",
    type: "select",
    placeholder: "Sort by...",
    options: [
      { label: "Name (A-Z)", value: "name-asc" },
      { label: "Name (Z-A)", value: "name-desc" },
      { label: "Newest first", value: "date-desc" },
      { label: "Oldest first", value: "date-asc" },
    ],
  },
]

function emptyValues(filters: FilterConfig[]): Record<string, string> {
  return Object.fromEntries(filters.map((f) => [f.key, ""]))
}

export default function FiltersPage() {
  const [userValues, setUserValues] = useState(emptyValues(userFilters))
  const [productValues, setProductValues] = useState(emptyValues(productFilters))
  const [minimalValues, setMinimalValues] = useState(emptyValues(minimalFilters))

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Filters</h1>
        <p className="text-muted-foreground">
          FilterBar component with text search, select dropdowns, and clear
          functionality.
        </p>
      </div>

      <Separator />

      {/* User Filters */}
      <Section
        title="User Filters"
        description="A full filter bar with search, role, status, and department selects."
      >
        <div className="space-y-4">
          <FilterBar
            filters={userFilters}
            values={userValues}
            onChange={(key, value) =>
              setUserValues((prev) => ({ ...prev, [key]: value }))
            }
            onClear={() => setUserValues(emptyValues(userFilters))}
          />
          <div className="rounded-md bg-muted p-3">
            <p className="text-sm font-medium">Active Filters:</p>
            <pre className="mt-1 text-xs text-muted-foreground">
              {JSON.stringify(
                Object.fromEntries(
                  Object.entries(userValues).filter(([, v]) => v !== "")
                ),
                null,
                2
              ) || "None"}
            </pre>
          </div>
        </div>
      </Section>

      {/* Product Filters */}
      <Section
        title="Product Filters"
        description="Filter bar for an e-commerce product listing."
      >
        <div className="space-y-4">
          <FilterBar
            filters={productFilters}
            values={productValues}
            onChange={(key, value) =>
              setProductValues((prev) => ({ ...prev, [key]: value }))
            }
            onClear={() => setProductValues(emptyValues(productFilters))}
          />
          <div className="rounded-md bg-muted p-3">
            <p className="text-sm font-medium">Active Filters:</p>
            <pre className="mt-1 text-xs text-muted-foreground">
              {JSON.stringify(
                Object.fromEntries(
                  Object.entries(productValues).filter(([, v]) => v !== "")
                ),
                null,
                2
              ) || "None"}
            </pre>
          </div>
        </div>
      </Section>

      {/* Minimal Filters */}
      <Section
        title="Minimal Filters"
        description="A simple search + sort combination."
      >
        <FilterBar
          filters={minimalFilters}
          values={minimalValues}
          onChange={(key, value) =>
            setMinimalValues((prev) => ({ ...prev, [key]: value }))
          }
          onClear={() => setMinimalValues(emptyValues(minimalFilters))}
        />
      </Section>
    </div>
  )
}
