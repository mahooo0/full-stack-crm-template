import Link from "next/link"

import {
  FormInput,
  LayoutDashboard,
  ListFilter,
  MousePointerClick,
  PanelLeft,
  RectangleEllipsis,
  SquareKanban,
  Table2,
} from "lucide-react"

const sections = [
  {
    href: "/buttons",
    title: "Buttons",
    description: "All button variants, sizes, loading states, and icon buttons.",
    icon: MousePointerClick,
  },
  {
    href: "/inputs",
    title: "Inputs",
    description: "Text, email, password, textarea, select, checkbox, radio, switch, and date picker.",
    icon: FormInput,
  },
  {
    href: "/forms",
    title: "Forms",
    description: "AutoForm with schema validation, multi-column layouts, FormDialog, and FormSheet.",
    icon: RectangleEllipsis,
  },
  {
    href: "/dialogs",
    title: "Dialogs & Sheets",
    description: "Dialog, Sheet, ConfirmDialog variants, and DetailSheet.",
    icon: SquareKanban,
  },
  {
    href: "/tables",
    title: "Tables",
    description: "DataTable with sorting, pagination, filtering, and row actions.",
    icon: Table2,
  },
  {
    href: "/dashboard",
    title: "Dashboard",
    description: "Stat cards, chart widgets, and a draggable dashboard grid.",
    icon: LayoutDashboard,
  },
  {
    href: "/sidebar-demo",
    title: "Sidebar",
    description: "Sidebar component with collapsible groups, active state, icons, and badges.",
    icon: PanelLeft,
  },
  {
    href: "/filters",
    title: "Filters",
    description: "FilterBar with text, select, and combined filter configurations.",
    icon: ListFilter,
  },
]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">CRM Template - Component Showcase</h1>
        <p className="text-lg text-muted-foreground">
          Browse interactive demos of every UI component and widget included in the
          CRM template. Click any section below to explore.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <Link
              key={section.href}
              href={section.href}
              className="group rounded-lg border bg-card p-6 transition-colors hover:border-primary/50 hover:bg-accent/50"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mb-1 text-lg font-semibold group-hover:text-primary">
                {section.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                {section.description}
              </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
