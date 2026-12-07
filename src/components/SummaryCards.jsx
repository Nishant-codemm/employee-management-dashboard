import { Building2, UserCheck, Users, UserX } from "lucide-react";

export default function SummaryCards({ employees }) {
  const activeEmployees = employees.filter(
    (employee) => employee.status.toLowerCase() === "active"
  ).length;
  const inactiveEmployees = employees.filter(
    (employee) => employee.status.toLowerCase() === "inactive"
  ).length;
  const departments = new Set(employees.map((employee) => employee.department));

  const cards = [
    { title: "Total Employees", value: employees.length, icon: Users, color: "bg-blue-50 text-blue-600" },
    { title: "Active Employees", value: activeEmployees, icon: UserCheck, color: "bg-emerald-50 text-emerald-600" },
    { title: "Inactive Employees", value: inactiveEmployees, icon: UserX, color: "bg-rose-50 text-rose-600" },
    { title: "Departments", value: departments.size, icon: Building2, color: "bg-indigo-50 text-indigo-600" },
  ];

  return (
    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ title, value, icon: Icon, color }) => (
        <article
          key={title}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{value}</p>
          </div>
          <div className={`rounded-lg p-3 ${color}`}>
            <Icon aria-hidden="true" className="h-6 w-6" />
          </div>
        </article>
      ))}
    </section>
  );
}
