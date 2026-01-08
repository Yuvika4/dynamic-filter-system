import type { Employee } from "../types/filters";

const pick = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const names = [
  "John Smith",
  "Emily Johnson",
  "Michael Brown",
  "Sarah Davis",
  "David Wilson",
  "Jessica Taylor",
  "Daniel Anderson",
  "Sophia Martinez",
  "James Thomas",
  "Olivia White",
  "Robert Harris",
  "Ava Clark",
  "William Lewis",
  "Mia Walker",
  "Ethan Hall",
  "Isabella Young",
  "Alexander King",
  "Charlotte Wright",
  "Benjamin Lopez",
  "Amelia Hill",
  "Lucas Scott",
  "Harper Green",
  "Henry Adams",
  "Evelyn Baker",
  "Jack Nelson",
  "Abigail Carter",
  "Logan Mitchell",
  "Ella Perez",
  "Samuel Roberts",
  "Lily Turner",
  "Noah Phillips",
  "Grace Campbell",
  "Matthew Parker",
  "Chloe Evans",
  "Joseph Edwards",
  "Zoey Collins",
  "Anthony Stewart",
  "Nora Sanchez",
  "Andrew Morris",
  "Hannah Rogers",
  "Ryan Reed",
  "Leah Cook",
  "Nathan Morgan",
  "Avery Bell",
  "Christian Murphy",
  "Scarlett Bailey",
  "Jonathan Rivera",
  "Aria Cooper",
  "Dylan Richardson",
  "Penelope Cox",
  "Aaron Howard",
  "Layla Ward",
];

const departments = [
  "Engineering",
  "Design",
  "HR",
  "Marketing",
  "Sales",
  "Finance",
];
const roles = [
  "Junior Developer",
  "Senior Developer",
  "Tech Lead",
  "Designer",
  "HR Manager",
  "Marketing Executive",
  "Sales Manager",
  "Finance Analyst",
];

const skillsPool = [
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
];

const cities = [
  { city: "San Francisco", state: "CA", country: "USA" },
  { city: "New York", state: "NY", country: "USA" },
  { city: "Austin", state: "TX", country: "USA" },
  { city: "Seattle", state: "WA", country: "USA" },
  { city: "Boston", state: "MA", country: "USA" },
];

export const employees: Employee[] = Array.from({ length: 52 }).map((_, i) => {
  const name = names[i % names.length];
  const department = pick(departments);
  const role = pick(roles);
  const salary = 50000 + Math.floor(Math.random() * 70000);
  const projects = Math.floor(Math.random() * 6) + 1;
  const performanceRating = Number((Math.random() * 2 + 3).toFixed(1));
  const joinYear = 2018 + Math.floor(Math.random() * 6);
  const joinMonth = Math.floor(Math.random() * 12) + 1;
  const joinDay = Math.floor(Math.random() * 28) + 1;
  const reviewYear = joinYear + Math.floor(Math.random() * 3);

  return {
    id: i + 1,
    name,
    email: name.toLowerCase().replace(" ", ".") + "@company.com",
    department,
    role,
    salary,
    joinDate: `${joinYear}-${String(joinMonth).padStart(2, "0")}-${String(
      joinDay
    ).padStart(2, "0")}`,
    lastReview: `${reviewYear}-01-15`,
    isActive: Math.random() > 0.3,
    skills: Array.from(
      new Set(Array.from({ length: 3 }).map(() => pick(skillsPool)))
    ),
    projects,
    performanceRating,
    address: pick(cities),
  };
});
