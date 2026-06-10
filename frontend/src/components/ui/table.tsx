import React from 'react'

interface TableProps<T> {
  data: T[]
  columns: {
    key: keyof T | string
    header: string
    render?: (value: any, item: T) => React.ReactNode
    width?: string
  }[]
  onRowClick?: (item: T) => void
  isLoading?: boolean
}

export function Table<T extends { id?: string }>({ data, columns, onRowClick, isLoading }: TableProps<T>) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full overflow-auto">
      <table className="w-full caption-bottom text-sm">
        <thead className="[&_tr]:border-b">
          <tr className="border-b border-border transition-colors hover:bg-muted/50">
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className="h-12 px-4 text-left align-middle font-medium text-muted-foreground"
                style={{ width: column.width }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_tr:last-child]:border-0">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-12 text-center text-muted-foreground">
                Aucune donnée disponible
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr
                key={item.id}
                className="border-b border-border transition-colors hover:bg-muted/50"
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((column) => (
                  <td key={String(column.key)} className="p-4 align-middle">
                    {column.render
                      ? column.render((item as any)[column.key as string], item)
                      : (item as any)[column.key as string]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
