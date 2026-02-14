export { DashboardGrid } from "./components/dashboard-grid"
export { WidgetContainer } from "./components/widget-container"
export { AddWidgetDialog } from "./components/add-widget-dialog"
export type { WidgetOption } from "./components/add-widget-dialog"
export { StatCard } from "./components/stat-card"
export { ChartWidget } from "./components/chart-widget"
export type { ChartDataPoint, ChartConfig } from "./components/chart-widget"
export { TableWidget } from "./components/table-widget"
export type { TableWidgetColumn } from "./components/table-widget"
export { CalendarWidget } from "./components/calendar-widget"
export { useDashboardStore } from "./stores/use-dashboard-store"
export type { WidgetConfig, WidgetLayout } from "./stores/use-dashboard-store"
export {
  useWidgetRegistry,
  registerWidget,
  getRegisteredWidget,
  getAllRegisteredWidgets,
} from "./hooks/use-widget-registry"
export type { WidgetRegistryEntry } from "./hooks/use-widget-registry"
