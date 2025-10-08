// src/features/EmployeeList/EmployeeFilter.js
import React from 'react';

const EmployeeFilter = ({ filter, setFilter }) => {
  const handleSearchChange = (event) => {
    setFilter(prev => ({ ...prev, searchTerm: event.target.value }));
  };

  const handleStatusChange = (event) => {
    setFilter(prev => ({ ...prev, status: event.target.value }));
  };

  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Search by Name or Title..."
        value={filter.searchTerm}
        onChange={handleSearchChange}
        className="search-input"
      />

      <select
        value={filter.status}
        onChange={handleStatusChange}
        className="status-select"
      >
        <option value="All">Filter by Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
    </div>
  );
};

export default EmployeeFilter;