import type { FilterCondition } from "../types/filters";
import { getNestedValue } from "./getNestedValue";


const normalizeString = (value: any) => String(value ?? "").toLowerCase();

const parseDate = (value: any) => {
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
};

const isFilterValid = (filter: FilterCondition) => {
  const { field, fieldType, operator, value } = filter;

  if (!field) return false;

  if (fieldType === "text") {
    return typeof value === "string" && value.trim() !== "";
  }

  if (fieldType === "number" || fieldType === "amount") {
    if (operator === "between") {
      return value?.min !== "" && value?.max !== "";
    }
    return value !== "" && value !== null;
  }

  if (fieldType === "date") {
    if (operator === "between") {
      return value?.start && value?.end;
    }
    return Boolean(value);
  }

    if (fieldType === "boolean") {
    return typeof value === "boolean";
  }

  if (fieldType === "singleSelect") {
    return value !== "";
  }

  if (fieldType === "multiSelect") {
    return Array.isArray(value) && value.length > 0;
  }

  return false;
};


export const applyFilters = <T extends Record<string, any>>(
  data: T[],
  filters: FilterCondition[]
): T[] => {
  if (!filters.length) return data;

  const activeFilters = filters.filter(isFilterValid);

  if (!activeFilters.length) return data;

  return data.filter((item) => {
    return activeFilters.every((filter) => {
      const fieldValue = getNestedValue(item, filter.field);
      const { fieldType, operator, value } = filter;

      if (fieldValue === undefined || fieldValue === null) {
        return false;
      }
      if (fieldType === "text") {
        const fieldStr = normalizeString(fieldValue);
        const inputStr = normalizeString(value);

        switch (operator) {
          case "equals":
            return fieldStr === inputStr;
          case "contains":
            return fieldStr.includes(inputStr);
          case "startsWith":
            return fieldStr.startsWith(inputStr);
          case "endsWith":
            return fieldStr.endsWith(inputStr);
          case "doesNotContain":
            return !fieldStr.includes(inputStr);
          default:
            return true;
        }
      }

      if (fieldType === "number" || fieldType === "amount") {
        const num = Number(fieldValue);

        switch (operator) {
          case "equals":
            return num === Number(value);
          case "greaterThan":
            return num > Number(value);
          case "lessThan":
            return num < Number(value);
          case "greaterThanOrEqual":
            return num >= Number(value);
          case "lessThanOrEqual":
            return num <= Number(value);
          case "between":
            return num >= Number(value.min) && num <= Number(value.max);
          default:
            return true;
        }
      }

      if (fieldType === "date") {
        const fieldDate = parseDate(fieldValue);
        if (!fieldDate) return false;

        if (operator === "between") {
          const start = parseDate(value.start);
          const end = parseDate(value.end);
          if (!start || !end) return true;
          return fieldDate >= start && fieldDate <= end;
        }

        const compareDate = parseDate(value);
        if (!compareDate) return true;

        switch (operator) {
          case "greaterThan":
            return fieldDate > compareDate;
          case "lessThan":
            return fieldDate < compareDate;
          default:
            return true;
        }
      }

      if (fieldType === "boolean") {
        return Boolean(fieldValue) === Boolean(value);
      }


      if (fieldType === "singleSelect") {
        return operator === "is" ? fieldValue === value : fieldValue !== value;
      }

      if (fieldType === "multiSelect") {
        if (!Array.isArray(fieldValue)) return false;

        if (operator === "in") {
          return value.some((v: any) => fieldValue.includes(v));
        }

        if (operator === "notIn") {
          return value.every((v: any) => !fieldValue.includes(v));
        }
      }

      return true;
    });
  });
};
