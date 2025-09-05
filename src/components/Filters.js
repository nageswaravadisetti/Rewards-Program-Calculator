import React from 'react';

const Filters = ({ selectedCustomer, onCustomerChange, customers, dateFilter, onDateFilterChange }) => {
  const years = [2021, 2022, 2023, 2024, 2025];
  const months = [
    { value: 'last3', label: 'Last 3 Months Default' },
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' }
  ];

  return (
    <div className="filters-section">
      <div className="filter-group">
        <label htmlFor="customer-select">
          <i className="fas fa-user"></i> Select Customer
        </label>
        <select
          id="customer-select"
          className="form-control"
          value={selectedCustomer || ''}
          onChange={(e) => onCustomerChange(e.target.value)}
        >
          <option value="">Choose a customer...</option>
          {customers.map(customer => (
            <option key={customer.customerId} value={customer.customerId}>
              {customer.name} (ID: {customer.customerId}) 
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="month-select">
          <i className="fas fa-calendar"></i> Month
        </label>
        <select
          id="month-select"
          className="form-control"
          value={dateFilter.month || 'last3'}
          onChange={(e) => onDateFilterChange({ ...dateFilter, month: e.target.value })}
        >
          {months.map(month => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="year-select">
          <i className="fas fa-calendar-alt"></i> Year
        </label>
        <select
          id="year-select"
          className="form-control"
          value={dateFilter.year || '2025'}
          disabled={dateFilter.month === 'last3'}
          onChange={(e) => onDateFilterChange({ ...dateFilter, year: e.target.value })}
          style={{ opacity: dateFilter.month === 'last3' ? 0.5 : 1 }}
        >
          {years.map(year => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;