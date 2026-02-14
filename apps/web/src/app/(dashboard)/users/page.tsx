"use client"

import { useState } from "react"

import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { z } from "zod"

import { PERMISSIONS } from "@workspace/config"
import { useCreateUser, useDeleteUser, useUserPermissions, useUsers } from "@workspace/hooks"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { ConfirmDialog } from "@workspace/ui/components/confirm-dialog"
import { DataTable, type DataTableColumn } from "@workspace/ui/components/data-table"
import { FormDialog } from "@workspace/ui/components/form-dialog"
import type { FormFieldConfig } from "@workspace/ui/components/auto-form"

const createUserSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

const createUserFields: FormFieldConfig[] = [
  { name: "firstName", label: "First Name", type: "text", placeholder: "John" },
  { name: "lastName", label: "Last Name", type: "text", placeholder: "Doe" },
  { name: "email", label: "Email", type: "email", placeholder: "user@example.com" },
  { name: "password", label: "Password", type: "password", placeholder: "Min 8 characters" },
]

export default function UsersPage() {
  const router = useRouter()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [createOpen, setCreateOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const { users, meta, isLoading } = useUsers({ page, limit: 10, search })
  const { createUser, isPending: isCreating } = useCreateUser()
  const { deleteUser, isPending: isDeleting } = useDeleteUser()
  const { hasPermission } = useUserPermissions()

  const canCreate = hasPermission(PERMISSIONS.USERS_CREATE)
  const canDelete = hasPermission(PERMISSIONS.USERS_DELETE)

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    {
      key: "displayName",
      header: "Name",
      sortable: true,
      render: (_value, row) => {
        const firstName = row.firstName as string
        const lastName = row.lastName as string
        const displayName = row.displayName as string
        return displayName || `${firstName || ""} ${lastName || ""}`.trim() || "-"
      },
    },
    { key: "email", header: "Email", sortable: true },
    {
      key: "status",
      header: "Status",
      render: (value) => (
        <Badge variant={value === "ACTIVE" ? "default" : "secondary"}>
          {String(value)}
        </Badge>
      ),
    },
    {
      key: "roles",
      header: "Roles",
      render: (value) => {
        const roles = value as Array<{ name: string }>
        return roles?.length > 0
          ? roles.map(r => (
              <Badge key={r.name} variant="outline" className="mr-1">
                {r.name}
              </Badge>
            ))
          : <span className="text-muted-foreground">-</span>
      },
    },
    {
      key: "createdAt",
      header: "Created",
      render: (value) => new Date(String(value)).toLocaleDateString(),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          <p className="text-muted-foreground">Manage user accounts</p>
        </div>
        {canCreate && (
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add User
          </Button>
        )}
      </div>

      <DataTable
        data={(users as Record<string, unknown>[]) || []}
        columns={columns}
        isLoading={isLoading}
        currentPage={page}
        totalPages={meta?.totalPages}
        totalItems={meta?.total}
        onPageChange={setPage}
        onSearch={setSearch}
        searchPlaceholder="Search users..."
        onViewRow={(row) => router.push(`/dashboard/users/${row.id}`)}
        onDeleteRow={canDelete ? (row) => setDeleteId(row.id as string) : undefined}
        emptyMessage="No users found"
      />

      <FormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        title="Create User"
        description="Add a new user to the system"
        fields={createUserFields}
        schema={createUserSchema}
        onSubmit={(values) => {
          createUser(values, {
            onSuccess: () => {
              toast.success("User created successfully")
              setCreateOpen(false)
            },
          })
        }}
        isLoading={isCreating}
        submitText="Create User"
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete User"
        description="Are you sure you want to delete this user? This action cannot be undone."
        variant="destructive"
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={() => {
          if (deleteId) {
            deleteUser(deleteId, {
              onSuccess: () => {
                toast.success("User deleted successfully")
                setDeleteId(null)
              },
            })
          }
        }}
      />
    </div>
  )
}
