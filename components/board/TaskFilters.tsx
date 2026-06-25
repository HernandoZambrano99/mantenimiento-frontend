"use client";

import { useEffect, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setFilters } from "@/store/tasksSlice";
import { SORT_OPTIONS } from "@/lib/constants";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export function TaskFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.tasks.filters);
  const [search, setSearch] = useState(filters.search ?? "");

  // Debounce the free-text search into the Redux filters (re-triggers fetch).
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setFilters({ search: search.trim() || undefined }));
    }, 350);
    return () => clearTimeout(timer);
  }, [search, dispatch]);

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
      <div className="relative min-w-[200px] flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por título..."
          className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
      </div>
      <Input
        type="date"
        label="Desde"
        value={filters.dueDateFrom ?? ""}
        onChange={(e) =>
          dispatch(setFilters({ dueDateFrom: e.target.value || undefined }))
        }
      />
      <Input
        type="date"
        label="Hasta"
        value={filters.dueDateTo ?? ""}
        onChange={(e) =>
          dispatch(setFilters({ dueDateTo: e.target.value || undefined }))
        }
      />
      <Select
        label="Ordenar por"
        value={filters.sortBy ?? "dueDate"}
        onChange={(e) => dispatch(setFilters({ sortBy: e.target.value }))}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Select>
      <Button
        variant="secondary"
        onClick={() =>
          dispatch(
            setFilters({
              sortDirection: filters.sortDirection === "ASC" ? "DESC" : "ASC",
            }),
          )
        }
      >
        <ArrowUpDown className="h-4 w-4" />
        {filters.sortDirection === "ASC" ? "Asc" : "Desc"}
      </Button>
    </div>
  );
}
