"use client";

import { useState } from "react";

type Employee = {
  id: number;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  salary: number;
  status: "Active" | "On Leave" | "Inactive";
};

const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "Daniel Wilson",
    email: "daniel@example.com",
    phone: "+44 7700 900111",
    position: "Hotel Manager",
    department: "Management",
    salary: 2500,
    status: "Active",
  },
  {
    id: 2,
    name: "Emma Johnson",
    email: "emma@example.com",
    phone: "+49 170 1234567",
    position: "Receptionist",
    department: "Reception",
    salary: 1200,
    status: "Active",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    phone: "+382 69 123 456",
    position: "Head Chef",
    department: "Restaurant",
    salary: 1800,
    status: "Active",
  },
  {
    id: 4,
    name: "Olivia Smith",
    email: "olivia@example.com",
    phone: "+382 67 123 456",
    position: "Housekeeper",
    department: "Housekeeping",
    salary: 950,
    status: "On Leave",
  },
];

export default function EmployeesPage() {
  const [employees, setEmployees] =
    useState<Employee[]>(initialEmployees);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    department: "Reception",
    salary: 0,
  });

  const active = employees.filter(
    e => e.status === "Active"
  ).length;

  const onLeave = employees.filter(
    e => e.status === "On Leave"
  ).length;

  const inactive = employees.filter(
    e => e.status === "Inactive"
  ).length;

  const totalPayroll = employees
    .filter(e => e.status !== "Inactive")
    .reduce((sum, e) => sum + e.salary, 0);

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.position.toLowerCase().includes(search.toLowerCase()) ||
      employee.department.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || employee.status === filter;

    return matchesSearch && matchesFilter;
  });

  function addEmployee() {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.position.trim() ||
      form.salary <= 0
    ) {
      alert("Please complete all required fields.");
      return;
    }

    if (
      employees.some(
        e => e.email.toLowerCase() === form.email.trim().toLowerCase()
      )
    ) {
      alert("An employee with this email already exists.");
      return;
    }

    const newEmployee: Employee = {
      id: Date.now(),
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      position: form.position.trim(),
      status: "Active",
    };

    setEmployees([...employees, newEmployee]);

    setForm({
      name: "",
      email: "",
      phone: "",
      position: "",
      department: "Reception",
      salary: 0,
    });

    setShowForm(false);
  }

  const statusColors = {
    Active:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    "On Leave":
      "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Inactive:
      "bg-red-500/10 text-red-400 border-red-500/20",
  };

  const stats = [
    { title: "Total Employees", value: employees.length },
    { title: "Active Employees", value: active },
    { title: "On Leave", value: onLeave },
    { title: "Inactive", value: inactive },
  ];

  return (
    <main className="min-h-screen bg-[#080d18] text-white p-6 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex flex-col md:flex-row justify-between gap-5 mb-10">

          <div>
            <p className="text-emerald-400 text-sm tracking-widest mb-2">
              NUR HOTEL MANAGEMENT
            </p>

            <h1 className="text-4xl font-bold">
              Employees <span className="text-emerald-400">.</span>
            </h1>

            <p className="text-gray-400 mt-2">
              Manage your hotel team and workforce.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-6 py-3 rounded-xl"
          >
            + Add Employee
          </button>

        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          {stats.map(stat => (
            <div
              key={stat.title}
              className="bg-[#111a2b] border border-white/5 rounded-2xl p-5"
            >
              <p className="text-gray-400 text-sm">
                {stat.title}
              </p>

              <h2 className="text-3xl font-bold mt-3">
                {stat.value}
              </h2>
            </div>
          ))}

        </div>

        {/* PAYROLL */}

        <div className="bg-[#111a2b] border border-white/5 rounded-2xl p-6 mb-8">

          <p className="text-gray-400 text-sm">
            Estimated Monthly Payroll
          </p>

          <h2 className="text-3xl font-bold text-emerald-400 mt-2">
            €{totalPayroll.toLocaleString()}
          </h2>

        </div>

        {/* ADD EMPLOYEE FORM */}

        {showForm && (
          <div className="bg-[#111a2b] border border-white/10 rounded-2xl p-6 mb-8">

            <h2 className="text-xl font-bold mb-6">
              Add New Employee
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

              <input
                placeholder="Full name"
                value={form.name}
                onChange={e => setForm({
                  ...form,
                  name: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm({
                  ...form,
                  email: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                placeholder="Phone number"
                value={form.phone}
                onChange={e => setForm({
                  ...form,
                  phone: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <input
                placeholder="Position"
                value={form.position}
                onChange={e => setForm({
                  ...form,
                  position: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

              <select
                value={form.department}
                onChange={e => setForm({
                  ...form,
                  department: e.target.value,
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              >
                <option>Reception</option>
                <option>Management</option>
                <option>Housekeeping</option>
                <option>Restaurant</option>
                <option>Kitchen</option>
                <option>Maintenance</option>
                <option>Security</option>
                <option>Finance</option>
              </select>

              <input
                type="number"
                min="1"
                placeholder="Monthly salary (€)"
                value={form.salary || ""}
                onChange={e => setForm({
                  ...form,
                  salary: Number(e.target.value),
                })}
                className="bg-[#080d18] border border-white/10 rounded-xl p-3"
              />

            </div>

            <button
              onClick={addEmployee}
              className="mt-6 bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 py-3 rounded-xl"
            >
              Save Employee
            </button>

          </div>
        )}

        {/* SEARCH AND FILTER */}

        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">

          <input
            placeholder="Search employee..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-[#111a2b] border border-white/10 rounded-xl px-5 py-3"
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-[#111a2b] border border-white/10 rounded-xl px-5 py-3"
          >
            <option value="All">All Employees</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

        {/* EMPLOYEE TABLE */}

        <div className="bg-[#111a2b] border border-white/5 rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-white/5">
            <h2 className="text-xl font-bold">
              Employee Directory
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              Manage your hotel's workforce.
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="text-gray-400 text-sm bg-white/[0.02]">
                <tr>
                  <th className="p-5">Employee</th>
                  <th className="p-5">Position</th>
                  <th className="p-5">Department</th>
                  <th className="p-5">Contact</th>
                  <th className="p-5">Salary</th>
                  <th className="p-5">Status</th>
                  <th className="p-5">Manage</th>
                </tr>
              </thead>

              <tbody>

                {filteredEmployees.map(employee => (

                  <tr
                    key={employee.id}
                    className="border-t border-white/5 hover:bg-white/[0.02]"
                  >

                    <td className="p-5 font-semibold">
                      {employee.name}
                    </td>

                    <td className="p-5 text-gray-300">
                      {employee.position}
                    </td>

                    <td className="p-5 text-gray-300">
                      {employee.department}
                    </td>

                    <td className="p-5">
                      <p className="text-gray-300 text-sm">
                        {employee.email}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {employee.phone}
                      </p>
                    </td>

                    <td className="p-5">
                      €{employee.salary.toLocaleString()}
                    </td>

                    <td className="p-5">
                      <span className={`px-3 py-1 rounded-full text-xs border ${statusColors[employee.status]}`}>
                        {employee.status}
                      </span>
                    </td>

                    <td className="p-5">
                      <select
                        value={employee.status}
                        onChange={e => setEmployees(employees.map(emp =>
                          emp.id === employee.id
                            ? {
                                ...emp,
                                status: e.target.value as Employee["status"],
                              }
                            : emp
                        ))}
                        className="bg-[#080d18] border border-white/10 rounded-lg p-2 text-sm"
                      >
                        <option value="Active">Active</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            {filteredEmployees.length === 0 && (
              <p className="text-center text-gray-400 py-10">
                No employees found.
              </p>
            )}

          </div>

        </div>

        <div className="text-center text-gray-500 text-sm mt-10">
          NUR AI © 2026 — Intelligent Hotel Management System
        </div>

      </div>

    </main>
  );
}