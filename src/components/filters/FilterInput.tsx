import {
  Checkbox,
  FormControlLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
} from "@mui/material";
import type { FilterInputProps } from "../../types/filters";

const FilterInput = ({
  fieldType,
  operator,
  value,
  options = [],
  onChange,
}: FilterInputProps) => {
 
  if (fieldType === "text") {
    return (
      <TextField
        fullWidth
        placeholder="Enter text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }


  if (fieldType === "number" || fieldType === "amount") {
    if (operator === "between") {
      return (
        <Stack direction="row" spacing={1} width="100%">
          <TextField
            type="number"
            placeholder="Min"
            value={value?.min ?? ""}
            onChange={(e) => onChange({ ...value, min: e.target.value })}
            fullWidth
          />
          <TextField
            type="number"
            placeholder="Max"
            value={value?.max ?? ""}
            onChange={(e) => onChange({ ...value, max: e.target.value })}
            fullWidth
          />
        </Stack>
      );
    }

    return (
      <TextField
        fullWidth
        type="number"
        placeholder="Enter number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  if (fieldType === "date") {
    if (operator === "between") {
      return (
        <Stack direction="row" spacing={1} width="100%">
          <TextField
            type="date"
            value={value?.start ?? ""}
            onChange={(e) => onChange({ ...value, start: e.target.value })}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            type="date"
            value={value?.end ?? ""}
            onChange={(e) => onChange({ ...value, end: e.target.value })}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </Stack>
      );
    }

    return (
      <TextField
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        fullWidth
        InputLabelProps={{ shrink: true }}
      />
    );
  }


  if (fieldType === "singleSelect") {
    return (
      <Select
        fullWidth
        value={value}
        onChange={(e) => onChange(e.target.value)}
        displayEmpty
      >
        <MenuItem value="" disabled>
          Select option
        </MenuItem>
        {options.map((opt) => (
          <MenuItem key={opt} value={opt}>
            {opt}
          </MenuItem>
        ))}
      </Select>
    );
  }

  if (fieldType === "multiSelect") {
    return (
      <Select
        fullWidth
        multiple
        value={value || []}
        onChange={(e) => onChange(e.target.value)}
        renderValue={(selected) => (selected as string[]).join(", ")}
      >
        {options.map((opt) => (
          <MenuItem key={opt} value={opt}>
            <Checkbox checked={value?.includes(opt)} />
            {opt}
          </MenuItem>
        ))}
      </Select>
    );
  }


  if (fieldType === "boolean") {
    return (
      <FormControlLabel
        control={
          <Switch
            checked={Boolean(value)}
            onChange={(e) => onChange(e.target.checked)}
          />
        }
        label={value ? "True" : "False"}
      />
    );
  }

  return null;
};

export default FilterInput;
