import { Box, IconButton, MenuItem, Select, Stack } from "@mui/material";
import { Trash2 } from "lucide-react";
import type { FilterRowProps, FilterCondition } from "../../types/filters";
import { fieldOptions, operatorsByFieldType } from "../../config/filterConfig";
import OperatorSelect from "./OperatorSelect";
import FilterInput from "./FilterInput";

const FilterRow = ({ filter, onChange, onRemove }: FilterRowProps) => {
  const selectedField = fieldOptions.find((f) => f.value === filter.field);

  const handleFieldChange = (fieldValue: string) => {
    const fieldConfig = fieldOptions.find((f) => f.value === fieldValue);

    if (!fieldConfig) return;

    const defaultOperator = operatorsByFieldType[fieldConfig.type][0];

    const updatedFilter: FilterCondition = {
      ...filter,
      field: fieldConfig.value,
      fieldType: fieldConfig.type,
      operator: defaultOperator,
      value:
        fieldConfig.type === "multiSelect"
          ? []
          : fieldConfig.type === "boolean"
          ? false
          : "",
    };

    onChange(updatedFilter);
  };

  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      alignItems="center"
    >
      <Select
        fullWidth
        value={filter.field}
        displayEmpty
        onChange={(e) => handleFieldChange(e.target.value)}
      >
        <MenuItem value="" disabled>
          Select Field
        </MenuItem>
        {fieldOptions.map((field) => (
          <MenuItem key={field.value} value={field.value}>
            {field.label}
          </MenuItem>
        ))}
      </Select>

      <OperatorSelect
        fieldType={filter.fieldType}
        operator={filter.operator}
        onChange={(op) => onChange({ ...filter, operator: op })}
      />

      <FilterInput
        fieldType={filter.fieldType}
        operator={filter.operator}
        value={filter.value}
        options={selectedField?.options}
        onChange={(value) => onChange({ ...filter, value })}
      />

      <Box>
        <IconButton color="error" onClick={() => onRemove(filter.id)}>
          <Trash2 size={18} />
        </IconButton>
      </Box>
    </Stack>
  );
};

export default FilterRow;
