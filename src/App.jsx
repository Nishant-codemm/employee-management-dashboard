import { useState } from "react";
import { initialEmployees } from "./data/employees";
import AddEmployeeModal from "./components/AddEmployeeModal";
import DepartmentChart from "./components/DepartmentChart";
import EmployeeTable from "./components/EmployeeTable";
import SummaryCards from "./components/SummaryCards";

export default function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addEmployee = (employee) => {
    setEmployees((currentEmployees) => {
      const lastId = currentEmployees.reduce((highest, currentEmployee) => {
        const number = Number(currentEmployee.id.match(/\d+$/)?.[0] || 0);
        return Math.max(highest, number);
      }, 0);
      const id = `EMP-${String(lastId + 1).padStart(3, "0")}`;
      return [...currentEmployees, { ...employee, id }];
    });
  };

  const toggleEmployeeStatus = (employeeId) => {
    setEmployees((currentEmployees) =>
      currentEmployees.map((employee) => {
        if (employee.id !== employeeId) return employee;
        const isActive = employee.status.toLowerCase() === "active";
        return { ...employee, status: isActive ? "Inactive" : "Active" };
      })
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">Employee Management Dashboard</h1>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            + Add Employee
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <SummaryCards employees={employees} />
        <DepartmentChart employees={employees} />
        <EmployeeTable employees={employees} onToggleStatus={toggleEmployeeStatus} />
      </main>
      <AddEmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddEmployee={addEmployee}
      />
    </div>
  );
}