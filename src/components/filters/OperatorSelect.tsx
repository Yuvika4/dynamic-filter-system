import { MenuItem, Select } from "@mui/material";
import type { Operator, FieldType } from "../../types/filters";
import { operatorsByFieldType } from "../../config/filterConfig";

interface OperatorSelectProps {
  fieldType: FieldType;
  operator: Operator;
  onChange: (operator: Operator) => void;
}

const OperatorSelect = ({
  fieldType,
  operator,
  onChange,
}: OperatorSelectProps) => {
  const operators = operatorsByFieldType[fieldType] || [];

  return (
    <Select
      fullWidth
      value={operator}
      onChange={(e) => onChange(e.target.value as Operator)}
    >
      {operators.map((op) => (
        <MenuItem key={op} value={op}>
          {formatOperatorLabel(op)}
        </MenuItem>
      ))}
    </Select>
  );
};

const formatOperatorLabel = (operator: Operator) => {
  const map: Record<Operator, string> = {
    equals: "Equals",
    contains: "Contains",
    startsWith: "Starts With",
    endsWith: "Ends With",
    doesNotContain: "Does Not Contain",

    greaterThan: "Greater Than",
    lessThan: "Less Than",
    greaterThanOrEqual: "Greater Than or Equal",
    lessThanOrEqual: "Less Than or Equal",
    between: "Between",

    is: "Is",
    isNot: "Is Not",
    in: "In",
    notIn: "Not In",
  };

  return map[operator] ?? operator;
};

export default OperatorSelect;
