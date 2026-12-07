# Employee Management Dashboard

A responsive Employee Management Dashboard built with React, Vite, and Tailwind CSS that allows users to view, search, filter, toggle status, and add employees in real time.

## Tech Stack

- **Frontend:** ReactJS (Vite), JavaScript (ES6+)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

## Features

- **Live Summary KPI Cards:** Displays real-time counts for Total Employees, Active Employees, Inactive Employees, and Unique Departments.
- **Department Overview Chart:** Pure Tailwind CSS grouped bar chart comparing Active vs. Inactive employees across departments.
- **Employee Directory Table:** Searchable by employee name and filterable by department, with one-click Active/Inactive status toggling.
- **Add Employee Modal:** Controlled form with required field and email format validation that appends new employees without a page reload.

## Project & Component Structure

```text
src/
├── components/
│   ├── SummaryCards.jsx      # Renders 4 live KPI metric cards from employee state
│   ├── DepartmentChart.jsx   # Pure Tailwind grouped bar chart by department
│   ├── EmployeeTable.jsx     # Searchable, filterable employee table with status toggle
│   └── AddEmployeeModal.jsx  # Validated modal form to add new employees
├── data/
│   └── employees.js          # Initial employee dataset
├── App.jsx                   # Root state management and layout container
└── main.jsx                  # Application entry point
```
