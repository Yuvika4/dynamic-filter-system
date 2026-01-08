import type { FieldOption, Operator } from "../types/filters";


export const fieldOptions: FieldOption[] = [
  {
    label: "Name",
    value: "name",
    type: "text",
  },
  {
    label: "Email",
    value: "email",
    type: "text",
  },
  {
    label: "Department",
    value: "department",
    type: "singleSelect",
    options: ["Engineering", "Design", "HR", "Marketing", "Sales", "Finance"],
  },
  {
    label: "Role",
    value: "role",
    type: "singleSelect",
    options: [
      "Junior Developer",
      "Senior Developer",
      "Tech Lead",
      "Designer",
      "HR Manager",
      "Marketing Executive",
      "Sales Manager",
      "Finance Analyst",
    ],
  },
  {
    label: "Salary",
    value: "salary",
    type: "amount",
  },
  {
    label: "Projects Count",
    value: "projects",
    type: "number",
  },
  {
    label: "Performance Rating",
    value: "performanceRating",
    type: "number",
  },
  {
    label: "Join Date",
    value: "joinDate",
    type: "date",
  },
  {
    label: "Last Review Date",
    value: "lastReview",
    type: "date",
  },
  {
    label: "Active Status",
    value: "isActive",
    type: "boolean",
  },
  {
    label: "Skills",
    value: "skills",
    type: "multiSelect",
    options: [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "Vue",
      "Angular",
      "Python",
      "Django",
      "AWS",
      "Docker",
    ],
  },
  {
    label: "City",
    value: "address.city",
    type: "singleSelect",
    options: ["San Francisco", "New York", "Austin", "Seattle", "Boston"],
  },
];


export const operatorsByFieldType: Record<string, Operator[]> = {
  text: ["equals", "contains", "startsWith", "endsWith", "doesNotContain"],

  number: [
    "equals",
    "greaterThan",
    "lessThan",
    "greaterThanOrEqual",
    "lessThanOrEqual",
    "between",
  ],

  amount: [
    "greaterThan",
    "lessThan",
    "greaterThanOrEqual",
    "lessThanOrEqual",
    "between",
  ],

  date: ["greaterThan", "lessThan", "between"],

  boolean: ["is"],

  singleSelect: ["is", "isNot"],

  multiSelect: ["in", "notIn"],
};
