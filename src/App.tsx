import { Container, Typography, Box } from "@mui/material";
import { employees } from "./data/employees";
import { useFilters } from "./hooks/useFilters";
import FilterBuilder from "./components/filters/FilterBuilder";
import DataTable from "./components/table/DataTable";

const App = () => {
  const {
    filters,
    setFilters,
    filteredData,
    addFilter,
    removeFilter,
    clearFilters,
  } = useFilters(employees);

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Employee Directory
      </Typography>

      <FilterBuilder
        filters={filters}
        setFilters={setFilters}
        addFilter={addFilter}
        removeFilter={removeFilter}
        clearFilters={clearFilters}
      />

      <Box mt={4}>
        <DataTable data={filteredData} />
      </Box>
    </Container>
  );
};

export default App;
