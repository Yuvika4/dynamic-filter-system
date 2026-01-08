# Dynamic Filter Component System

A reusable, type-safe dynamic filter system built using **React** and **TypeScript**.  
This project demonstrates how to design scalable, config-driven filters that can be applied to structured datasets in a clean and maintainable way.

---

##  Features

- Dynamic filter builder
- Add and remove multiple filter conditions
- Field-based operator selection
- Context-aware input rendering
- Clear all filters
- Real-time filtering updates

---

## Supported Filter Types

- Text (equals, contains, starts with, ends with)
- Number & Amount (greater than, less than, between)
- Date (before, after, between)
- Boolean (true / false)
- Single select
- Multi select
- Nested object fields (e.g. `address.city`)

---

##  Filtering Logic

- AND logic across different filters
- OR logic within multi-select filters
- Case-insensitive text matching
- Safe handling of null and undefined values
- Incomplete filter conditions are ignored

---

##  Tech Stack

- React
- TypeScript
- Vite
- Material UI
- Lucide React

---

### Install dependencies

npm install

### Run project

npm run dev



