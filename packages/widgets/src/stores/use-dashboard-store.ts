import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface WidgetLayout {
  i: string
  x: number
  y: number
  w: number
  h: number
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
}

export interface WidgetConfig {
  id: string
  type: string
  title?: string
  props?: Record<string, unknown>
}

interface DashboardState {
  layouts: WidgetLayout[]
  activeWidgets: string[]
  widgets: WidgetConfig[]
  addWidget: (widgetId: string, layout: Partial<WidgetLayout>) => void
  removeWidget: (widgetId: string) => void
  updateLayouts: (layouts: WidgetLayout[]) => void
  resetToDefault: () => void
}

const DEFAULT_WIDGETS: WidgetConfig[] = [
  { id: "stat-users", type: "stat-card", title: "Total Users", props: { icon: "users", color: "blue" } },
  { id: "stat-roles", type: "stat-card", title: "Active Roles", props: { icon: "shield", color: "green" } },
  { id: "stat-sessions", type: "stat-card", title: "Active Sessions", props: { icon: "activity", color: "orange" } },
  { id: "stat-audit", type: "stat-card", title: "Audit Events", props: { icon: "file-text", color: "purple" } },
  { id: "chart-activity", type: "chart", title: "User Activity", props: { chartType: "line" } },
  { id: "table-recent", type: "recent-table", title: "Recent Users" },
]

const DEFAULT_LAYOUTS: WidgetLayout[] = [
  { i: "stat-users", x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "stat-roles", x: 3, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "stat-sessions", x: 6, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "stat-audit", x: 9, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "chart-activity", x: 0, y: 2, w: 8, h: 4, minW: 4, minH: 3 },
  { i: "table-recent", x: 8, y: 2, w: 4, h: 4, minW: 3, minH: 3 },
]

const DEFAULT_ACTIVE_WIDGETS = DEFAULT_WIDGETS.map((w) => w.id)

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      layouts: DEFAULT_LAYOUTS,
      activeWidgets: DEFAULT_ACTIVE_WIDGETS,
      widgets: DEFAULT_WIDGETS,

      addWidget: (widgetId: string, layout: Partial<WidgetLayout>) =>
        set((state) => {
          if (state.activeWidgets.includes(widgetId)) return state

          const maxY = state.layouts.length > 0
            ? Math.max(...state.layouts.map((l) => l.y + l.h))
            : 0

          const newLayout: WidgetLayout = {
            i: widgetId,
            x: 0,
            y: maxY,
            w: layout.w ?? 4,
            h: layout.h ?? 3,
            minW: layout.minW ?? 2,
            minH: layout.minH ?? 2,
            ...layout,
          }

          return {
            layouts: [...state.layouts, newLayout],
            activeWidgets: [...state.activeWidgets, widgetId],
          }
        }),

      removeWidget: (widgetId: string) =>
        set((state) => ({
          layouts: state.layouts.filter((l) => l.i !== widgetId),
          activeWidgets: state.activeWidgets.filter((id) => id !== widgetId),
          widgets: state.widgets.filter((w) => w.id !== widgetId),
        })),

      updateLayouts: (layouts: WidgetLayout[]) =>
        set({ layouts }),

      resetToDefault: () =>
        set({
          layouts: DEFAULT_LAYOUTS,
          activeWidgets: DEFAULT_ACTIVE_WIDGETS,
          widgets: DEFAULT_WIDGETS,
        }),
    }),
    {
      name: "dashboard-storage",
    }
  )
)
