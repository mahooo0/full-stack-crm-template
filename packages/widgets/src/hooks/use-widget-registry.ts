import * as React from "react"

export interface WidgetRegistryEntry {
  type: string
  label: string
  description: string
  component: React.ComponentType<Record<string, unknown>>
  defaultSize: { w: number; h: number; minW?: number; minH?: number }
  icon?: React.ComponentType<{ className?: string }>
}

interface WidgetRegistry {
  widgets: Map<string, WidgetRegistryEntry>
  register: (entry: WidgetRegistryEntry) => void
  unregister: (type: string) => void
  get: (type: string) => WidgetRegistryEntry | undefined
  getAll: () => WidgetRegistryEntry[]
  has: (type: string) => boolean
}

const registryRef: { current: Map<string, WidgetRegistryEntry> } = {
  current: new Map(),
}

export function useWidgetRegistry(): WidgetRegistry {
  const [, forceRender] = React.useState(0)

  const register = React.useCallback((entry: WidgetRegistryEntry) => {
    registryRef.current.set(entry.type, entry)
    forceRender((n) => n + 1)
  }, [])

  const unregister = React.useCallback((type: string) => {
    registryRef.current.delete(type)
    forceRender((n) => n + 1)
  }, [])

  const get = React.useCallback((type: string) => {
    return registryRef.current.get(type)
  }, [])

  const getAll = React.useCallback(() => {
    return Array.from(registryRef.current.values())
  }, [])

  const has = React.useCallback((type: string) => {
    return registryRef.current.has(type)
  }, [])

  return {
    widgets: registryRef.current,
    register,
    unregister,
    get,
    getAll,
    has,
  }
}

export function registerWidget(entry: WidgetRegistryEntry): void {
  registryRef.current.set(entry.type, entry)
}

export function getRegisteredWidget(type: string): WidgetRegistryEntry | undefined {
  return registryRef.current.get(type)
}

export function getAllRegisteredWidgets(): WidgetRegistryEntry[] {
  return Array.from(registryRef.current.values())
}
