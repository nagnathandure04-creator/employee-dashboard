// src/features/EmployeeList/EmployeeList.js
import React from 'react';
import EmployeeRow from './EmployeeRow';

const EmployeeList = ({ employees }) => {
  if (!employees || employees.length === 0) {
    return <p>No employees found.</p>;
  }

  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Title</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <EmployeeRow key={emp.id || Math.random()} employee={emp} />
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeList;