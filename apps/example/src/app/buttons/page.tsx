"use client"

import { useState } from "react"

import {
  ArrowRight,
  Download,
  Heart,
  Loader2,
  Mail,
  Plus,
  Settings,
  Trash2,
} from "lucide-react"

import { Button } from "@workspace/ui/components/button"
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

export default function ButtonsPage() {
  const [loading, setLoading] = useState(false)

  const handleLoadingClick = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Buttons</h1>
        <p className="text-muted-foreground">
          All button variants, sizes, states, and icon configurations.
        </p>
      </div>

      <Separator />

      {/* Variants */}
      <Section
        title="Variants"
        description="Six built-in variants for different semantic purposes."
      >
        <div className="flex flex-wrap gap-3">
          <Button variant="default">Default</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
      </Section>

      {/* Sizes */}
      <Section
        title="Sizes"
        description="Four size options: default, small, large, and icon."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </Section>

      {/* With Icons */}
      <Section
        title="With Icons"
        description="Buttons can include leading or trailing icons."
      >
        <div className="flex flex-wrap gap-3">
          <Button>
            <Mail className="h-4 w-4" />
            Login with Email
          </Button>
          <Button variant="secondary">
            <Download className="h-4 w-4" />
            Download
          </Button>
          <Button variant="outline">
            Continue
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="destructive">
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
          <Button variant="ghost">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
          <Button variant="outline" size="icon">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </Section>

      {/* Loading State */}
      <Section
        title="Loading State"
        description="Buttons display a spinner and optional loading text while in the loading state."
      >
        <div className="flex flex-wrap gap-3">
          <Button isLoading>Default Loading</Button>
          <Button isLoading loadingText="Saving...">
            Save
          </Button>
          <Button isLoading variant="destructive">
            Deleting
          </Button>
          <Button isLoading variant="outline" loadingText="Processing...">
            Process
          </Button>
          <Button onClick={handleLoadingClick} isLoading={loading}>
            {loading ? "Working..." : "Click to Load (2s)"}
          </Button>
        </div>
      </Section>

      {/* Disabled State */}
      <Section
        title="Disabled State"
        description="Disabled buttons cannot be interacted with."
      >
        <div className="flex flex-wrap gap-3">
          <Button disabled>Default</Button>
          <Button disabled variant="destructive">
            Destructive
          </Button>
          <Button disabled variant="outline">
            Outline
          </Button>
          <Button disabled variant="secondary">
            Secondary
          </Button>
          <Button disabled variant="ghost">
            Ghost
          </Button>
          <Button disabled variant="link">
            Link
          </Button>
        </div>
      </Section>

      {/* Combinations */}
      <Section
        title="Combined Examples"
        description="Realistic button combinations you might use in an application."
      >
        <div className="space-y-4">
          <div className="flex gap-3">
            <Button>Save Changes</Button>
            <Button variant="outline">Cancel</Button>
          </div>
          <div className="flex gap-3">
            <Button variant="destructive">
              <Trash2 className="h-4 w-4" />
              Delete Account
            </Button>
            <Button variant="ghost">Cancel</Button>
          </div>
          <div className="flex gap-3">
            <Button size="lg">
              <Plus className="h-4 w-4" />
              Create New Project
            </Button>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Loader2 className="h-3 w-3" />
              Refresh
            </Button>
            <Button size="sm" variant="outline">
              Export
            </Button>
            <Button size="sm" variant="outline">
              Import
            </Button>
          </div>
        </div>
      </Section>
    </div>
  )
}
