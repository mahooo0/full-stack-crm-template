"use client"

import * as React from "react"

import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"

import { Button } from "./button"
import { Checkbox } from "./checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu"
import { Input } from "./input"
import { Skeleton } from "./skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"

export interface DataTableColumn<T> {
  key: string
  header: string
  sortable?: boolean
  editable?: boolean
  render?: (value: unknown, row: T) => React.ReactNode
  renderEdit?: (value: unknown, row: T, onChange: (value: unknown) => void) => React.ReactNode
  className?: string
  width?: string
}

export interface DataTablePagination {
  page: number
  limit: number
  total: number
  onChange: (page: number) => void
}

export interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  idField?: keyof T
  pagination?: DataTablePagination
  onSearch?: (query: string) => void
  searchPlaceholder?: string
  onViewRow?: (row: T) => void
  onEditRow?: (row: T) => void
  onDeleteRow?: (row: T) => void
  onSaveRow?: (row: T) => void
  showActionsColumn?: boolean
  customActions?: (row: T) => React.ReactNode
  enableSelection?: boolean
  onSelectionChange?: (selectedRows: T[]) => void
  enableInlineEdit?: boolean
  isLoading?: boolean
  emptyMessage?: string
  className?: string
}

type SortDirection = "asc" | "desc" | null
type SortState = { key: string; direction: SortDirection }

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  idField = "id" as keyof T,
  pagination,
  onSearch,
  searchPlaceholder = "Search...",
  onViewRow,
  onEditRow,
  onDeleteRow,
  onSaveRow,
  showActionsColumn = true,
  customActions,
  enableSelection = false,
  onSelectionChange,
  enableInlineEdit = false,
  isLoading = false,
  emptyMessage = "No data found.",
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<SortState>({ key: "", direction: null })
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set())
  const [editingRowId, setEditingRowId] = React.useState<string | null>(null)
  const [editDraft, setEditDraft] = React.useState<Partial<T> | null>(null)

  const hasActions = showActionsColumn && (onViewRow || onEditRow || onDeleteRow || customActions || enableInlineEdit)

  // Sorting
  const sortedData = React.useMemo(() => {
    if (!sort.key || !sort.direction) return data

    return [...data].sort((a, b) => {
      const aVal = a[sort.key]
      const bVal = b[sort.key]
      if (aVal == null) return 1
      if (bVal == null) return -1
      if (aVal < bVal) return sort.direction === "asc" ? -1 : 1
      if (aVal > bVal) return sort.direction === "asc" ? 1 : -1
      return 0
    })
  }, [data, sort])

  const handleSort = (key: string) => {
    setSort((prev) => {
      if (prev.key !== key) return { key, direction: "asc" }
      if (prev.direction === "asc") return { key, direction: "desc" }
      return { key: "", direction: null }
    })
  }

  const getSortIcon = (key: string) => {
    if (sort.key !== key) return <ArrowUpDown className="h-3 w-3" />
    if (sort.direction === "asc") return <ChevronUp className="h-3 w-3" />
    return <ChevronDown className="h-3 w-3" />
  }

  // Search
  const handleSearch = (value: string) => {
    setSearchQuery(value)
    onSearch?.(value)
  }

  // Selection
  const getRowId = (row: T): string => String(row[idField] ?? "")

  const allSelected = sortedData.length > 0 && sortedData.every((row) => selectedIds.has(getRowId(row)))
  const someSelected = sortedData.some((row) => selectedIds.has(getRowId(row)))

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set())
      onSelectionChange?.([])
    } else {
      const allIds = new Set(sortedData.map(getRowId))
      setSelectedIds(allIds)
      onSelectionChange?.(sortedData)
    }
  }

  const toggleSelectRow = (row: T) => {
    const id = getRowId(row)
    const newSet = new Set(selectedIds)
    if (newSet.has(id)) {
      newSet.delete(id)
    } else {
      newSet.add(id)
    }
    setSelectedIds(newSet)
    onSelectionChange?.(sortedData.filter((r) => newSet.has(getRowId(r))))
  }

  // Inline Editing
  const beginEdit = (row: T) => {
    setEditingRowId(getRowId(row))
    setEditDraft({ ...row })
  }

  const cancelEdit = () => {
    setEditingRowId(null)
    setEditDraft(null)
  }

  const commitEdit = () => {
    if (!editDraft) return
    onSaveRow?.(editDraft as T)
    setEditingRowId(null)
    setEditDraft(null)
  }

  const handleCellChange = (key: string, value: unknown) => {
    setEditDraft((prev) => (prev ? { ...prev, [key]: value } : null))
  }

  const handleRowDoubleClick = (row: T) => {
    if (enableInlineEdit && !editingRowId) {
      beginEdit(row)
    }
  }

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      commitEdit()
    }
    if (e.key === "Escape") {
      e.preventDefault()
      cancelEdit()
    }
  }

  // Pagination
  const totalPages = pagination
    ? Math.ceil(pagination.total / pagination.limit)
    : 1
  const currentPage = pagination?.page ?? 1

  const renderEditCell = (col: DataTableColumn<T>, value: unknown) => {
    if (col.renderEdit) {
      return col.renderEdit(value, editDraft as T, (newValue) => handleCellChange(col.key, newValue))
    }

    return (
      <Input
        className="h-8 text-sm"
        value={String(value ?? "")}
        onChange={(e) => handleCellChange(col.key, e.target.value)}
        onKeyDown={handleEditKeyDown}
        autoFocus
      />
    )
  }

  const renderLoadingSkeleton = () => {
    const colCount = columns.length + (enableSelection ? 1 : 0) + (hasActions ? 1 : 0)
    return Array.from({ length: 5 }, (_, i) => (
      <TableRow key={`skeleton-${i}`}>
        {Array.from({ length: colCount }, (_, j) => (
          <TableCell key={`skeleton-${i}-${j}`}>
            <Skeleton className="h-5 w-full" />
          </TableCell>
        ))}
      </TableRow>
    ))
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Search Bar */}
      {onSearch && (
        <div className="flex items-center gap-4">
          <Input
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="max-w-sm"
          />
          {enableSelection && selectedIds.size > 0 && (
            <span className="text-sm text-muted-foreground">
              {selectedIds.size} row{selectedIds.size !== 1 ? "s" : ""} selected
            </span>
          )}
        </div>
      )}

      {/* Selection info when no search */}
      {!onSearch && enableSelection && selectedIds.size > 0 && (
        <div className="text-sm text-muted-foreground">
          {selectedIds.size} row{selectedIds.size !== 1 ? "s" : ""} selected
        </div>
      )}

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {enableSelection && (
                <TableHead className="w-[40px]">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={toggleSelectAll}
                    aria-label="Select all"
                  />
                </TableHead>
              )}
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className={col.className}
                  style={col.width ? { width: col.width } : undefined}
                >
                  {col.sortable ? (
                    <button
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                      onClick={() => handleSort(col.key)}
                    >
                      {col.header}
                      {getSortIcon(col.key)}
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              ))}
              {hasActions && <TableHead className="w-[70px]">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence mode="popLayout">
              {isLoading ? (
                renderLoadingSkeleton()
              ) : sortedData.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={
                      columns.length +
                      (enableSelection ? 1 : 0) +
                      (hasActions ? 1 : 0)
                    }
                    className="h-24 text-center"
                  >
                    {emptyMessage}
                  </TableCell>
                </TableRow>
              ) : (
                sortedData.map((row, i) => {
                  const rowId = getRowId(row)
                  const isEditing = editingRowId === rowId
                  const currentRow = isEditing && editDraft ? (editDraft as T) : row

                  return (
                    <motion.tr
                      key={rowId || i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: i * 0.02 }}
                      className={cn(
                        "border-b transition-colors hover:bg-muted/50",
                        isEditing && "bg-muted/30",
                        selectedIds.has(rowId) && "bg-accent/50"
                      )}
                      onDoubleClick={() => handleRowDoubleClick(row)}
                    >
                      {enableSelection && (
                        <TableCell>
                          <Checkbox
                            checked={selectedIds.has(rowId)}
                            onCheckedChange={() => toggleSelectRow(row)}
                            aria-label={`Select row ${rowId}`}
                          />
                        </TableCell>
                      )}
                      {columns.map((col) => (
                        <TableCell key={col.key} className={col.className}>
                          {isEditing && col.editable
                            ? renderEditCell(col, currentRow[col.key])
                            : col.render
                              ? col.render(row[col.key], row)
                              : String(row[col.key] ?? "")}
                        </TableCell>
                      ))}
                      {hasActions && (
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          {isEditing ? (
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 hover:bg-green-50 hover:text-green-600"
                                onClick={commitEdit}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 hover:bg-red-50 hover:text-red-600"
                                onClick={cancelEdit}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                {onViewRow && (
                                  <DropdownMenuItem onClick={() => onViewRow(row)}>
                                    <Eye className="mr-2 h-4 w-4" />
                                    View
                                  </DropdownMenuItem>
                                )}
                                {onEditRow && (
                                  <DropdownMenuItem onClick={() => onEditRow(row)}>
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                )}
                                {enableInlineEdit && (
                                  <DropdownMenuItem onClick={() => beginEdit(row)}>
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Edit Inline
                                  </DropdownMenuItem>
                                )}
                                {customActions?.(row)}
                                {onDeleteRow && (
                                  <DropdownMenuItem
                                    onClick={() => onDeleteRow(row)}
                                    className="text-destructive focus:text-destructive"
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </TableCell>
                      )}
                    </motion.tr>
                  )
                })
              )}
            </AnimatePresence>
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <div className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
            {pagination.total !== undefined && ` (${pagination.total} items)`}
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => pagination.onChange(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {generatePageNumbers(currentPage, totalPages).map((pageNum, idx) => (
              pageNum === null ? (
                <span key={`ellipsis-${idx}`} className="px-1 text-muted-foreground">
                  ...
                </span>
              ) : (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => pagination.onChange(pageNum)}
                >
                  {pageNum}
                </Button>
              )
            ))}

            <Button
              variant="outline"
              size="sm"
              onClick={() => pagination.onChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function generatePageNumbers(currentPage: number, totalPages: number): (number | null)[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages: (number | null)[] = [1]

  if (currentPage > 3) {
    pages.push(null)
  }

  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (currentPage < totalPages - 2) {
    pages.push(null)
  }

  pages.push(totalPages)

  return pages
}
