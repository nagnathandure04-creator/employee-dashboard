import React, { useState } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  // Sample employees
  const [employees, setEmployees] = useState([
    { id: 1, name: "John Doe", department: "IT", title: "Developer", status: "Active" },
    { id: 2, name: "Jane Smith", department: "HR", title: "Manager", status: "Inactive" },
    { id: 3, name: "Alice Brown", department: "Finance", title: "Analyst", status: "Active" },
  ]);

  // Form state
  const [newEmployee, setNewEmployee] = useState({
    id: "",
    name: "",
    department: "",
    title: "",
    status: "Active",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee({ ...newEmployee, [name]: value });
  };

  // Add employee
  const addEmployee = (e) => {
    e.preventDefault();

    if (!newEmployee.id || !newEmployee.name || !newEmployee.department || !newEmployee.title) {
      alert("Please fill in all fields!");
      return;
    }

    setEmployees([...employees, newEmployee]);

    // Reset form
    setNewEmployee({ id: "", name: "", department: "", title: "", status: "Active" });
  };

  // Toggle status
  const toggleStatus = (id) => {
    setEmployees(
      employees.map(emp =>
        emp.id === id ? { ...emp, status: emp.status === "Active" ? "Inactive" : "Active" } : emp
      )
    );
  };

  // Delete employee
  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="dashboard">
      {/* Employee Form */}
      <form className="employee-form" onSubmit={addEmployee}>
        <input
          type="text"
          name="id"
          placeholder="ID"
          value={newEmployee.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newEmployee.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={newEmployee.department}
          onChange={handleChange}
        />
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newEmployee.title}
          onChange={handleChange}
        />
        <select name="status" value={newEmployee.status} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button type="submit" className="btn-add">Add Employee</button>
      </form>

      {/* Employee Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Title</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.title}</td>
              <td className={emp.status === "Active" ? "active" : "inactive"}>
                {emp.status}
              </td>
              <td>
                <button className="btn-edit" onClick={() => toggleStatus(emp.id)}>
                  Toggle Status
                </button>
                <button className="btn-delete" onClick={() => deleteEmployee(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;