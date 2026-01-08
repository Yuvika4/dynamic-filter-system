import { useMemo, useState } from "react";
import type { FilterCondition } from "../types/filters";
import { applyFilters } from "../utils/applyFilters";
import { v4 as uuidv4 } from "uuid";


export const useFilters = <T extends Record<string, any>>(data: T[]) => {
  const [filters, setFilters] = useState<FilterCondition[]>([]);

  const filteredData = useMemo(() => {
    return applyFilters(data, filters);
  }, [data, filters]);

  const addFilter = () => {
    setFilters((prev) => [
      ...prev,
      {
        id: uuidv4(),
        field: "",
        fieldType: "text",
        operator: "contains",
        value: "",
      },
    ]);
  };

  const updateFilter = (updatedFilter: FilterCondition) => {
    setFilters((prev) =>
      prev.map((f) => (f.id === updatedFilter.id ? updatedFilter : f))
    );
  };

  const removeFilter = (id: string) => {
    setFilters((prev) => prev.filter((f) => f.id !== id));
  };

  const clearFilters = () => {
    setFilters([]);
  };

  return {
    filters,
    setFilters,
    filteredData,
    addFilter,
    updateFilter,
    removeFilter,
    clearFilters,
  };
};
