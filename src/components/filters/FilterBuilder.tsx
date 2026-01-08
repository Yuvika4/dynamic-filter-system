import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import FilterRow from "./FilterRow";
import type { FilterBuilderProps, FilterCondition } from "../../types/filters";

const FilterBuilder = ({
  filters,
  setFilters,
  addFilter,
  removeFilter,
  clearFilters,
}: FilterBuilderProps) => {
  return (
    <Paper elevation={2} sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Typography variant="h6">Filters</Typography>
        {filters.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            No filters applied. Click "Add Filter" to start.
          </Typography>
        )}

        {filters.map((filter: FilterCondition) => (
          <FilterRow
            key={filter.id}
            filter={filter}
            onChange={(updated) =>
              setFilters((prev) =>
                prev.map((f) => (f.id === updated.id ? updated : f))
              )
            }
            onRemove={removeFilter}
          />
        ))}

        <Box display="flex" gap={2} flexWrap="wrap">
          <Button variant="contained" onClick={addFilter}>
            Add Filter
          </Button>

          {filters.length > 0 && (
            <Button variant="outlined" color="error" onClick={clearFilters}>
              Clear All
            </Button>
          )}
        </Box>
      </Stack>
    </Paper>
  );
};

export default FilterBuilder;
