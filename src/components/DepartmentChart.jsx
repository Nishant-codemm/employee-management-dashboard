export default function DepartmentChart({ employees }) {
  const departments = [...new Set(employees.map((employee) => employee.department))].map((department) => ({
    name: department,
    active: employees.filter((employee) => employee.department === department && employee.status.toLowerCase() === "active").length,
    inactive: employees.filter((employee) => employee.department === department && employee.status.toLowerCase() === "inactive").length,
  }));
  const maxCount = Math.max(1, ...departments.map((department) => Math.max(department.active, department.inactive)));

  return (
    <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-slate-900">Employee Overview by Department</h2>
        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />Active</span>
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />Inactive</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-full">
          <div className="relative h-48 border-b border-slate-200">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((line) => (
                <div key={line} className="border-t border-dashed border-slate-100" />
              ))}
            </div>
            <div className="relative flex h-full items-end gap-4 px-2">
              {departments.map((department) => (
                <div key={department.name} className="flex h-full min-w-20 flex-1 items-end justify-center">
                  <div className="flex h-full items-end gap-1.5">
                    {[{ label: "Active", count: department.active, color: "bg-emerald-500" }, { label: "Inactive", count: department.inactive, color: "bg-rose-400" }].map((bar) => (
                      <div key={bar.label} className="flex h-full flex-col items-center justify-end">
                        <span className="mb-1 text-xs font-medium text-slate-600">{bar.count}</span>
                        <div
                          title={`${department.name} ${bar.label}: ${bar.count}`}
                          className={`min-h-[6px] w-6 rounded-t-md ${bar.color}`}
                          style={{ height: `${(bar.count / maxCount) * 144}px` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-4 px-2">
            {departments.map((department) => (
              <div key={department.name} className="min-w-20 flex-1 py-2 text-center text-xs text-slate-600">
                {department.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
