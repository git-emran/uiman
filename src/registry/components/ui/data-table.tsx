import * as React from "react"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Minus,
  Search,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/* Primitive Table Elements                                                   */
/* -------------------------------------------------------------------------- */

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-x-auto">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
))
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
))
TableBody.displayName = "TableBody"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b border-border transition-colors hover:bg-muted/40 data-[state=selected]:bg-muted",
      className
    )}
    {...props}
  />
))
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-10 px-3 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      "p-3 align-middle [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
TableCell.displayName = "TableCell"

/* -------------------------------------------------------------------------- */
/* DataTable                                                                  */
/* -------------------------------------------------------------------------- */

export interface ColumnDef<TData> {
  id: string
  header: React.ReactNode
  accessorKey?: keyof TData
  cell?: (row: TData) => React.ReactNode
  sortable?: boolean
  align?: "left" | "center" | "right"
  className?: string
  enableHiding?: boolean
}

export interface DataTableProps<TData extends Record<string, unknown>> {
  columns: ColumnDef<TData>[]
  data: TData[]
  getRowId?: (row: TData, index: number) => string
  searchable?: boolean
  searchPlaceholder?: string
  searchKeys?: (keyof TData)[]
  selectable?: boolean
  onSelectionChange?: (selectedRows: TData[]) => void
  columnToggle?: boolean
  pageSize?: number
  emptyMessage?: React.ReactNode
  className?: string
}

type SortDirection = "asc" | "desc" | null

function DataTable<TData extends Record<string, unknown>>({
  columns,
  data,
  getRowId,
  searchable = true,
  searchPlaceholder = "Filter rows...",
  searchKeys,
  selectable = false,
  onSelectionChange,
  columnToggle = true,
  pageSize = 5,
  emptyMessage = "No results found.",
  className,
}: DataTableProps<TData>) {
  const [search, setSearch] = React.useState("")
  const [sortCol, setSortCol] = React.useState<string | null>(null)
  const [sortDir, setSortDir] = React.useState<SortDirection>(null)
  const [page, setPage] = React.useState(0)
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(
    () => new Set()
  )
  const [hiddenCols, setHiddenCols] = React.useState<Set<string>>(
    () => new Set()
  )
  const [colMenuOpen, setColMenuOpen] = React.useState(false)
  const colMenuRef = React.useRef<HTMLDivElement | null>(null)

  const resolveRowId = React.useCallback(
    (row: TData, idx: number) => {
      if (getRowId) return getRowId(row, idx)
      if ("id" in row && row.id !== undefined) return String(row.id)
      return String(idx)
    },
    [getRowId]
  )

  React.useEffect(() => {
    if (!colMenuOpen) return
    const handlePointerDown = (e: PointerEvent) => {
      if (
        colMenuRef.current &&
        !colMenuRef.current.contains(e.target as Node)
      ) {
        setColMenuOpen(false)
      }
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [colMenuOpen])

  const filteredData = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return data

    return data.filter((row) => {
      const keys =
        searchKeys ??
        (columns
          .map((c) => c.accessorKey)
          .filter(Boolean) as (keyof TData)[])
      return keys.some((key) =>
        String(row[key] ?? "")
          .toLowerCase()
          .includes(q)
      )
    })
  }, [columns, data, search, searchKeys])

  const sortedData = React.useMemo(() => {
    if (!sortCol || !sortDir) return filteredData
    const col = columns.find((c) => c.id === sortCol)
    if (!col?.accessorKey) return filteredData

    const key = col.accessorKey
    return [...filteredData].sort((a, b) => {
      const av = a[key]
      const bv = b[key]
      if (av === bv) return 0
      if (av === undefined || av === null) return 1
      if (bv === undefined || bv === null) return -1

      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv))
      return sortDir === "asc" ? cmp : -cmp
    })
  }, [columns, filteredData, sortCol, sortDir])

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize))
  const safePage = Math.min(page, totalPages - 1)
  const paginatedData = React.useMemo(() => {
    const start = safePage * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [pageSize, safePage, sortedData])

  React.useEffect(() => {
    setPage(0)
  }, [search, sortCol, sortDir])

  const visibleColumns = React.useMemo(
    () => columns.filter((c) => !hiddenCols.has(c.id)),
    [columns, hiddenCols]
  )

  const toggleSort = (colId: string) => {
    if (sortCol !== colId) {
      setSortCol(colId)
      setSortDir("asc")
    } else if (sortDir === "asc") {
      setSortDir("desc")
    } else {
      setSortCol(null)
      setSortDir(null)
    }
  }

  const pageRowIds = paginatedData.map((row, idx) =>
    resolveRowId(row, safePage * pageSize + idx)
  )
  const selectedOnPageCount = pageRowIds.filter((id) =>
    selectedIds.has(id)
  ).length
  const allPageSelected =
    pageRowIds.length > 0 && selectedOnPageCount === pageRowIds.length
  const somePageSelected =
    selectedOnPageCount > 0 && selectedOnPageCount < pageRowIds.length

  const updateSelection = (nextSet: Set<string>) => {
    setSelectedIds(nextSet)
    if (onSelectionChange) {
      const selectedRows = data.filter((row, idx) =>
        nextSet.has(resolveRowId(row, idx))
      )
      onSelectionChange(selectedRows)
    }
  }

  const toggleAllOnPage = () => {
    const next = new Set(selectedIds)
    if (allPageSelected) {
      pageRowIds.forEach((id) => next.delete(id))
    } else {
      pageRowIds.forEach((id) => next.add(id))
    }
    updateSelection(next)
  }

  const toggleRow = (id: string) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    updateSelection(next)
  }

  const toggleColumn = (colId: string) => {
    setHiddenCols((prev) => {
      const next = new Set(prev)
      if (next.has(colId)) next.delete(colId)
      else next.add(colId)
      return next
    })
  }

  return (
    <div className={cn("w-full space-y-3", className)}>
      {/* Toolbar */}
      {(searchable || columnToggle) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {searchable ? (
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="flex h-9 w-full rounded-md border border-input bg-background pl-8 pr-3 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
          ) : (
            <div />
          )}

          {columnToggle && (
            <div ref={colMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setColMenuOpen((o) => !o)}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground shadow-xs hover:bg-accent cursor-pointer"
              >
                <Columns3 className="h-3.5 w-3.5 text-muted-foreground" />
                Columns
              </button>

              {colMenuOpen && (
                <div className="absolute right-0 top-full z-40 mt-1.5 w-44 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md animate-content-show">
                  {columns
                    .filter((c) => c.enableHiding !== false)
                    .map((col) => {
                      const isVisible = !hiddenCols.has(col.id)
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => toggleColumn(col.id)}
                          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer"
                        >
                          <span className="flex h-3.5 w-3.5 items-center justify-center">
                            {isVisible && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span className="truncate">{col.header}</span>
                        </button>
                      )
                    })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-xs overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              {selectable && (
                <TableHead className="w-10">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={
                      somePageSelected ? "mixed" : allPageSelected
                    }
                    aria-label="Select all rows on page"
                    onClick={toggleAllOnPage}
                    className={cn(
                      "inline-flex h-4 w-4 items-center justify-center rounded-[4px] border border-primary/40 bg-background transition-colors cursor-pointer",
                      (allPageSelected || somePageSelected) &&
                        "border-primary bg-primary text-primary-foreground"
                    )}
                  >
                    {somePageSelected ? (
                      <Minus className="h-3 w-3 stroke-[3]" />
                    ) : allPageSelected ? (
                      <Check className="h-3 w-3 stroke-[3]" />
                    ) : null}
                  </button>
                </TableHead>
              )}

              {visibleColumns.map((col) => {
                const isSorted = sortCol === col.id
                const alignClass =
                  col.align === "right"
                    ? "text-right justify-end"
                    : col.align === "center"
                    ? "text-center justify-center"
                    : "text-left justify-start"

                return (
                  <TableHead key={col.id} className={col.className}>
                    {col.sortable && col.accessorKey ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col.id)}
                        className={cn(
                          "inline-flex w-full items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground cursor-pointer",
                          alignClass
                        )}
                      >
                        <span>{col.header}</span>
                        {isSorted && sortDir === "asc" ? (
                          <ArrowUp className="h-3.5 w-3.5 text-foreground" />
                        ) : isSorted && sortDir === "desc" ? (
                          <ArrowDown className="h-3.5 w-3.5 text-foreground" />
                        ) : (
                          <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />
                        )}
                      </button>
                    ) : (
                      <div className={cn("flex items-center", alignClass)}>
                        {col.header}
                      </div>
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={visibleColumns.length + (selectable ? 1 : 0)}
                  className="h-24 text-center text-sm text-muted-foreground"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((row, idx) => {
                const rowId = resolveRowId(row, safePage * pageSize + idx)
                const isSelected = selectedIds.has(rowId)

                return (
                  <TableRow
                    key={rowId}
                    data-state={isSelected ? "selected" : undefined}
                  >
                    {selectable && (
                      <TableCell>
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isSelected}
                          aria-label={`Select row ${rowId}`}
                          onClick={() => toggleRow(rowId)}
                          className={cn(
                            "inline-flex h-4 w-4 items-center justify-center rounded-[4px] border border-primary/40 bg-background transition-colors cursor-pointer",
                            isSelected &&
                              "border-primary bg-primary text-primary-foreground"
                          )}
                        >
                          {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                        </button>
                      </TableCell>
                    )}

                    {visibleColumns.map((col) => {
                      const alignClass =
                        col.align === "right"
                          ? "text-right"
                          : col.align === "center"
                          ? "text-center"
                          : "text-left"

                      return (
                        <TableCell
                          key={col.id}
                          className={cn(alignClass, col.className)}
                        >
                          {col.cell
                            ? col.cell(row)
                            : col.accessorKey
                            ? String(row[col.accessorKey] ?? "")
                            : null}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer / Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <div>
          {selectable ? (
            <span>
              {selectedIds.size} of {sortedData.length} row(s) selected.
            </span>
          ) : (
            <span>Showing {paginatedData.length} of {sortedData.length} row(s).</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span>
            Page {safePage + 1} of {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              aria-label="Previous page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-accent disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              aria-label="Next page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-accent disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export {
  DataTable,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
}
