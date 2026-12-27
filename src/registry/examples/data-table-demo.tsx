import { DataTable, type ColumnDef } from "@/registry/components/ui/data-table"

type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

const payments: Payment[] = [
  { id: "PAY-001", amount: 316, status: "success", email: "ken99@example.com" },
  { id: "PAY-002", amount: 242, status: "success", email: "abe45@example.com" },
  { id: "PAY-003", amount: 837, status: "processing", email: "monserrat44@example.com" },
  { id: "PAY-004", amount: 874, status: "success", email: "silas22@example.com" },
  { id: "PAY-005", amount: 721, status: "failed", email: "carmella@example.com" },
  { id: "PAY-006", amount: 450, status: "pending", email: "alex.dev@example.com" },
  { id: "PAY-007", amount: 129, status: "success", email: "nina.ui@example.com" },
]

const statusStyles: Record<Payment["status"], string> = {
  success: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  processing: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  failed: "bg-destructive/15 text-destructive",
}

const columns: ColumnDef<Payment>[] = [
  {
    id: "id",
    header: "Invoice",
    accessorKey: "id",
    sortable: true,
    cell: (row) => <span className="font-mono text-xs font-medium">{row.id}</span>,
  },
  {
    id: "status",
    header: "Status",
    accessorKey: "status",
    sortable: true,
    cell: (row) => (
      <span
        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${statusStyles[row.status]}`}
      >
        {row.status}
      </span>
    ),
  },
  {
    id: "email",
    header: "Email",
    accessorKey: "email",
    sortable: true,
  },
  {
    id: "amount",
    header: "Amount",
    accessorKey: "amount",
    sortable: true,
    align: "right",
    cell: (row) => (
      <span className="font-mono font-medium">
        ${row.amount.toFixed(2)}
      </span>
    ),
  },
]

export function DataTableDemo() {
  return (
    <div className="p-4 w-full max-w-3xl mx-auto">
      <DataTable
        columns={columns}
        data={payments}
        selectable
        searchable
        searchPlaceholder="Filter by invoice, status, or email..."
        pageSize={4}
      />
    </div>
  )
}
