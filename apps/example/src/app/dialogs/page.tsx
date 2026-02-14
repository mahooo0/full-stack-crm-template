"use client"

import { useState } from "react"

import { toast } from "sonner"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { ConfirmDialog } from "@workspace/ui/components/confirm-dialog"
import { DetailSheet } from "@workspace/ui/components/detail-sheet"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog"
import { Separator } from "@workspace/ui/components/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet"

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

export default function DialogsPage() {
  const [confirmDefault, setConfirmDefault] = useState(false)
  const [confirmWarning, setConfirmWarning] = useState(false)
  const [confirmDestructive, setConfirmDestructive] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const [detailSheetOpen, setDetailSheetOpen] = useState(false)

  const handleDestructiveConfirm = () => {
    setConfirmLoading(true)
    setTimeout(() => {
      setConfirmLoading(false)
      setConfirmDestructive(false)
      toast.success("Item deleted successfully")
    }, 1500)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Dialogs & Sheets</h1>
        <p className="text-muted-foreground">
          Modal dialogs, slide-out sheets, confirm dialogs, and detail sheets.
        </p>
      </div>

      <Separator />

      {/* Basic Dialog */}
      <Section
        title="Dialog"
        description="A centered modal dialog with framer-motion animations."
      >
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open Basic Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Basic Dialog</DialogTitle>
                <DialogDescription>
                  This is a simple dialog component with smooth spring animations.
                </DialogDescription>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">
                You can place any content inside a dialog. Use DialogFooter for action
                buttons.
              </p>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Dialog with Form</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you are done.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <input
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    defaultValue="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    defaultValue="john@example.com"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button onClick={() => toast.success("Profile saved!")}>
                  Save Changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </Section>

      {/* Sheet (all sides) */}
      <Section
        title="Sheet"
        description="Slide-out panels from all four sides of the screen."
      >
        <div className="flex flex-wrap gap-3">
          {(["right", "left", "top", "bottom"] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger asChild>
                <Button variant="outline" className="capitalize">
                  Open {side}
                </Button>
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle>Sheet from {side}</SheetTitle>
                  <SheetDescription>
                    This sheet slides in from the {side} side of the screen.
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Sheets are useful for secondary content, forms, or navigation
                    that does not require the user to leave the current page.
                  </p>
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm font-medium">Example Content</p>
                    <p className="text-sm text-muted-foreground">
                      This could be a form, a list of items, or any other content.
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          ))}
        </div>
      </Section>

      {/* Confirm Dialog Variants */}
      <Section
        title="Confirm Dialog Variants"
        description="Pre-built confirmation dialogs for different semantic actions."
      >
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setConfirmDefault(true)}>
            Default Confirm
          </Button>
          <Button variant="outline" onClick={() => setConfirmWarning(true)}>
            Warning Confirm
          </Button>
          <Button variant="destructive" onClick={() => setConfirmDestructive(true)}>
            Destructive Confirm
          </Button>
        </div>

        <ConfirmDialog
          open={confirmDefault}
          onOpenChange={setConfirmDefault}
          title="Confirm Action"
          description="Are you sure you want to proceed with this action? This is a default confirmation."
          variant="default"
          confirmLabel="Yes, proceed"
          onConfirm={() => {
            setConfirmDefault(false)
            toast.success("Action confirmed!")
          }}
        />

        <ConfirmDialog
          open={confirmWarning}
          onOpenChange={setConfirmWarning}
          title="Warning"
          description="This action may have unintended consequences. Please review before continuing."
          variant="warning"
          confirmLabel="I understand"
          onConfirm={() => {
            setConfirmWarning(false)
            toast.warning("Proceeded with warning")
          }}
        />

        <ConfirmDialog
          open={confirmDestructive}
          onOpenChange={setConfirmDestructive}
          title="Delete Item"
          description="This action cannot be undone. This will permanently delete the item and all associated data."
          variant="destructive"
          confirmLabel="Delete"
          isLoading={confirmLoading}
          onConfirm={handleDestructiveConfirm}
        />
      </Section>

      {/* Detail Sheet */}
      <Section
        title="Detail Sheet"
        description="A pre-built sheet for displaying record details with label-value pairs."
      >
        <Button onClick={() => setDetailSheetOpen(true)}>
          View User Details
        </Button>

        <DetailSheet
          open={detailSheetOpen}
          onOpenChange={setDetailSheetOpen}
          title="User Details"
          description="Complete information for this user record."
          fields={[
            { label: "Full Name", value: "John Doe" },
            { label: "Email", value: "john.doe@example.com" },
            {
              label: "Role",
              value: <Badge variant="outline">Admin</Badge>,
            },
            {
              label: "Status",
              value: <Badge>Active</Badge>,
            },
            { label: "Department", value: "Engineering" },
            { label: "Phone", value: "+1 (555) 123-4567" },
            { label: "Location", value: "San Francisco, CA" },
            { label: "Joined", value: "January 15, 2024" },
            {
              label: "Bio",
              value:
                "Senior software engineer with 10+ years of experience building scalable web applications.",
            },
          ]}
          footer={
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                Edit
              </Button>
              <Button variant="destructive" className="flex-1">
                Deactivate
              </Button>
            </div>
          }
        />
      </Section>
    </div>
  )
}
