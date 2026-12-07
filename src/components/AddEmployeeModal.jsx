import { useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  name: "",
  email: "",
  department: "",
  designation: "",
  status: "Active",
};

export default function AddEmployeeModal({ isOpen, onClose, onAddEmployee }) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const email = formData.email.trim();

    if (!formData.name.trim()) nextErrors.name = "Employee name is required.";
    if (!email) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!formData.department.trim()) nextErrors.department = "Department is required.";
    if (!formData.designation.trim()) nextErrors.designation = "Designation is required.";
    if (!formData.status) nextErrors.status = "Status is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onAddEmployee({
      ...formData,
      name: formData.name.trim(),
      email,
      department: formData.department.trim(),
      designation: formData.designation.trim(),
    });
    setFormData(emptyForm);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-employee-title"
        className="w-full max-w-lg rounded-xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="add-employee-title" className="text-lg font-semibold text-slate-900">Add Employee</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          <label className="block text-sm font-medium text-slate-700">
            Employee Name
            <input
              value={formData.name}
              onChange={(event) => updateField("name", event.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              value={formData.email}
              onChange={(event) => updateField("email", event.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Department
            <input
              value={formData.department}
              onChange={(event) => updateField("department", event.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.department && <span className="mt-1 block text-xs text-red-600">{errors.department}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Designation
            <input
              value={formData.designation}
              onChange={(event) => updateField("designation", event.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.designation && <span className="mt-1 block text-xs text-red-600">{errors.designation}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Status
            <select
              value={formData.status}
              onChange={(event) => updateField("status", event.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            {errors.status && <span className="mt-1 block text-xs text-red-600">{errors.status}</span>}
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Add Employee
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
