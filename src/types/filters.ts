
export type FieldType =
  | "text"
  | "number"
  | "date"
  | "boolean"
  | "singleSelect"
  | "multiSelect"
  | "amount";

export type Operator =
  | "equals"
  | "contains"
  | "startsWith"
  | "endsWith"
  | "doesNotContain"

  | "greaterThan"
  | "lessThan"
  | "greaterThanOrEqual"
  | "lessThanOrEqual"
  | "between"

  | "is"
  | "isNot"
  | "in"
  | "notIn";



export interface FilterCondition {
  id: string; 
  field: string; 
  fieldType: FieldType; 
  operator: Operator; 
  value: any; 
}


export interface FieldOption {
  label: string; 
  value: string;
  type: FieldType;
  options?: string[]; 
}


export interface FilterBuilderProps {
  filters: FilterCondition[];
  setFilters: React.Dispatch<React.SetStateAction<FilterCondition[]>>;
  addFilter: () => void;
  removeFilter: (id: string) => void;
  clearFilters: () => void;
}



export interface FilterRowProps {
  filter: FilterCondition;
  onChange: (updatedFilter: FilterCondition) => void;
  onRemove: (id: string) => void;
}


export interface FilterInputProps {
  fieldType: FieldType;
  operator: Operator;
  value: any;
  options?: string[];
  onChange: (value: any) => void;
}


export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  joinDate: string;
  lastReview: string;
  isActive: boolean;
  skills: string[];
  projects: number;
  performanceRating: number;
  address: {
    city: string;
    state: string;
    country: string;
  };
}
