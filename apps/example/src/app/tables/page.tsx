"use client"

import { useState } from "react"

import { toast } from "sonner"

import { Badge } from "@workspace/ui/components/badge"
import {
  DataTable,
  type DataTableColumn,
} from "@workspace/ui/components/data-table"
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

interface User {
  id: string
  name: string
  email: string
  role: string
  status: string
  department: string
  joined: string
}

const sampleUsers: User[] = [
  { id: "1", name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active", department: "Engineering", joined: "2024-01-15" },
  { id: "2", name: "Bob Smith", email: "bob@example.com", role: "Manager", status: "Active", department: "Marketing", joined: "2024-02-20" },
  { id: "3", name: "Charlie Brown", email: "charlie@example.com", role: "Developer", status: "Inactive", department: "Engineering", joined: "2024-03-10" },
  { id: "4", name: "Diana Prince", email: "diana@example.com", role: "Designer", status: "Active", department: "Design", joined: "2024-04-05" },
  { id: "5", name: "Edward Norton", email: "edward@example.com", role: "Developer", status: "Active", department: "Engineering", joined: "2024-05-12" },
  { id: "6", name: "Fiona Apple", email: "fiona@example.com", role: "Manager", status: "Active", department: "Sales", joined: "2024-06-01" },
  { id: "7", name: "George Lucas", email: "george@example.com", role: "Admin", status: "Active", department: "Operations", joined: "2024-07-18" },
  { id: "8", name: "Hannah Montana", email: "hannah@example.com", role: "User", status: "Inactive", department: "Support", joined: "2024-08-22" },
  { id: "9", name: "Ivan Drago", email: "ivan@example.com", role: "Developer", status: "Active", department: "Engineering", joined: "2024-09-30" },
  { id: "10", name: "Julia Roberts", email: "julia@example.com", role: "Designer", status: "Active", department: "Design", joined: "2024-10-14" },
  { id: "11", name: "Kevin Hart", email: "kevin@example.com", role: "User", status: "Active", department: "Marketing", joined: "2024-11-03" },
  { id: "12", name: "Laura Palmer", email: "laura@example.com", role: "Manager", status: "Inactive", department: "Sales", joined: "2024-12-01" },
]

const columns: DataTableColumn<User>[] = [
  { key: "name", header: "Name", sortable: true, editable: true },
  { key: "email", header: "Email", sortable: true, editable: true },
  {
    key: "role",
    header: "Role",
    sortable: true,
    render: (value) => (
      <Badge variant="outline">{String(value)}</Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    render: (value) => (
      <Badge variant={value === "Active" ? "default" : "secondary"}>
        {String(value)}
      </Badge>
    ),
  },
  { key: "department", header: "Department", sortable: true },
  { key: "joined", header: "Joined", sortable: true },
]

export default function TablesPage() {
  const [page, setPage] = useState(1)
  const [searchData, setSearchData] = useState(sampleUsers)
  const limit = 5

  const handleSearch = (query: string) => {
    if (!query) {
      setSearchData(sampleUsers)
      setPage(1)
      return
    }
    const filtered = sampleUsers.filter(
      (u) =>
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase()) ||
        u.role.toLowerCase().includes(query.toLowerCase())
    )
    setSearchData(filtered)
    setPage(1)
  }

  const paginatedData = searchData.slice((page - 1) * limit, page * limit)

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Tables</h1>
        <p className="text-muted-foreground">
          DataTable with sorting, pagination, search, row actions, selection,
          and inline editing.
        </p>
      </div>

      <Separator />

      {/* Basic DataTable */}
      <Section
        title="Basic DataTable"
        description="Sortable columns, search, pagination, and row action menus."
      >
        <DataTable
          data={paginatedData}
          columns={columns}
          onSearch={handleSearch}
          searchPlaceholder="Search users..."
          pagination={{
            page,
            limit,
            total: searchData.length,
            onChange: setPage,
          }}
          onViewRow={(row) => toast.info(`View: ${row.name}`)}
          onEditRow={(row) => toast.info(`Edit: ${row.name}`)}
          onDeleteRow={(row) => toast.error(`Delete: ${row.name}`)}
        />
      </Section>

      {/* With Selection */}
      <Section
        title="With Row Selection"
        description="Enable checkbox selection on each row."
      >
        <DataTable
          data={sampleUsers.slice(0, 5)}
          columns={columns.slice(0, 4)}
          enableSelection
          onSelectionChange={(rows) =>
            toast.info(`Selected ${rows.length} rows`)
          }
          onViewRow={(row) => toast.info(`View: ${row.name}`)}
        />
      </Section>

      {/* Inline Editing */}
      <Section
        title="Inline Editing"
        description="Double-click a row to edit inline. Press Enter to save or Escape to cancel."
      >
        <DataTable
          data={sampleUsers.slice(0, 5)}
          columns={columns.slice(0, 4)}
          enableInlineEdit
          onSaveRow={(row) => toast.success(`Saved: ${row.name}`)}
        />
      </Section>

      {/* Loading State */}
      <Section
        title="Loading State"
        description="Skeleton loading placeholder while data is fetching."
      >
        <DataTable
          data={[]}
          columns={columns.slice(0, 4)}
          isLoading
        />
      </Section>

      {/* Empty State */}
      <Section
        title="Empty State"
        description="Custom message when no data matches."
      >
        <DataTable
          data={[]}
          columns={columns.slice(0, 4)}
          emptyMessage="No users found matching your criteria."
        />
      </Section>
    </div>
  )
}
