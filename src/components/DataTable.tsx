import { useState, useMemo } from "react";

 export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T extends { id: string | number }>({

  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: "asc" | "desc";
  }>({ key: null, direction: "asc" });

  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

 
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key!];
      const bVal = b[sortConfig.key!];
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const toggleSort = (key: keyof T) => {
    setSortConfig(prev =>
      prev.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" }
    );
  };

  const toggleSelect = (row: T) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(row.id)) {
      newSet.delete(row.id);
    } else {
      if (!selectable) return;
      newSet.add(row.id);
    }
    setSelectedIds(newSet);
    onRowSelect?.(data.filter(d => newSet.has(d.id)));
  };

  return (
    <div className="overflow-x-auto">
      <table
        className="min-w-full border border-gray-200 text-left"
        aria-label="Data table"
      >
        <thead className="bg-gray-100">
          <tr>
            {selectable && <th className="p-2">Select</th>}
            {columns.map(col => (
              <th
                key={col.key}
                className="p-2 cursor-pointer select-none"
                onClick={() => col.sortable && toggleSort(col.dataIndex)}
                aria-sort={
                  sortConfig.key === col.dataIndex
                    ? sortConfig.direction === "asc"
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                {col.title}
                {col.sortable && sortConfig.key === col.dataIndex && (
                  <span className="ml-1">{sortConfig.direction === "asc" ? "▲" : "▼"}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="p-4 text-center text-gray-500"
              >
                Loading...
              </td>
            </tr>
          ) : sortedData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="p-4 text-center text-gray-500"
              >
                No data available
              </td>
            </tr>
          ) : (
            sortedData.map(row => (
              <tr
                key={row.id}
                className={`border-t hover:bg-gray-50 ${
                  selectedIds.has(row.id) ? "bg-blue-50" : ""
                }`}
              >
                {selectable && (
                  <td className="p-2">
                    <input
                      type="checkbox"
                      aria-label="Select row"
                      checked={selectedIds.has(row.id)}
                      onChange={() => toggleSelect(row)}
                      className="h-4 w-4"
                    />
                  </td>
                )}
                {columns.map(col => (
                  <td key={col.key} className="p-2">
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
