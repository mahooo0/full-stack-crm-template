"use client"

import { useState } from "react"

import { Plus } from "lucide-react"
import { toast } from "sonner"
import { z } from "zod"

import {
  useCreateRole,
  useDeleteRole,
  usePermissions,
  useRoles,
} from "@workspace/hooks"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { ConfirmDialog } from "@workspace/ui/components/confirm-dialog"
import { DataTable, type DataTableColumn } from "@workspace/ui/components/data-table"
import { FormDialog } from "@workspace/ui/components/form-dialog"
import type { FormFieldConfig } from "@workspace/ui/components/auto-form"

const createRoleSchema = z.object({
  name: z.string().min(2, "Name is required"),
  description: z.string().optional(),
})

const createRoleFields: FormFieldConfig[] = [
  { name: "name", label: "Role Name", type: "text", placeholder: "e.g. Manager" },
  { name: "description", label: "Description", type: "textarea", placeholder: "Role description..." },
]

export default function RolesPage() {
  const [createOpen, setCreateOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const { roles, isLoading } = useRoles()
  const { createRole, isPending: isCreating } = useCreateRole()
  const { deleteRole, isPending: isDeleting } = useDeleteRole()

  const columns: DataTableColumn<Record<string, unknown>>[] = [
    { key: "name", header: "Name", sortable: true },
    { key: "description", header: "Description" },
    {
      key: "permissions",
      header: "Permissions",
      render: (value) => {
        const perms = value as string[]
        return (
          <span className="text-sm text-muted-foreground">
            {perms?.length || 0} permissions
          </span>
        )
      },
    },
    {
      key: "isSystem",
      header: "Type",
      render: (value) => (
        <Badge variant={value ? "default" : "secondary"}>
          {value ? "System" : "Custom"}
        </Badge>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Roles</h1>
          <p className="text-muted-foreground">Manage roles and permissions</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Create Role
        </Button>
      </div>

      <DataTable
        data={(roles as unknown as Record<string, unknown>[]) || []}
        columns={columns}
        isLoading={isLoading}
        onDeleteRow={(row) => {
          if (row.isSystem) {
            toast.error("Cannot delete system roles")
            return
          }
          setDeleteId(row.id as string)
        }}
        emptyMessage="No roles found"
      />

      <FormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        title="Create Role"
        description="Create a new custom role"
        fields={createRoleFields}
        schema={createRoleSchema}
        onSubmit={(values) => {
          createRole(
            { ...values, permissions: [] },
            {
              onSuccess: () => {
                toast.success("Role created")
                setCreateOpen(false)
              },
            },
          )
        }}
        isLoading={isCreating}
        submitLabel="Create Role"
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete Role"
        description="This will remove this role from all assigned users."
        variant="destructive"
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={() => {
          if (deleteId) {
            deleteRole(deleteId, {
              onSuccess: () => {
                toast.success("Role deleted")
                setDeleteId(null)
              },
            })
          }
        }}
      />
    </div>
  )
}
