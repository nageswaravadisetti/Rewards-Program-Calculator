import React from 'react';
import { calculateMonthlyBreakdown, formatMonthYear } from '../utils/rewardCalculator';

const MonthlyBreakdown = ({ transactions }) => {
  const monthlyData = calculateMonthlyBreakdown(transactions);
  const sortedMonths = Object.keys(monthlyData).sort().reverse();

  if (sortedMonths.length === 0) {
    return (
      <div className="monthly-breakdown">
        <h2>
          <i className="fas fa-chart-bar"></i>
          Monthly Reward Points
        </h2>
        <div className="no-data-state">
          <div className="no-data-content">
            <i className="fas fa-calendar-times"></i>
            <h3>No Monthly Data</h3>
            <p>No transactions found for the selected period.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="monthly-breakdown">
      <h2>
        <i className="fas fa-chart-bar"></i>
        Monthly Reward Points
      </h2>
      {sortedMonths.map(monthYear => {
        const data = monthlyData[monthYear];
        return (
           <div key={monthYear} className="monthly-item">
            <div className="month-info">
              <h4>{formatMonthYear(monthYear)}</h4>
              <div className="month-points">{data.points} points</div>
              <p>Transactions: {data.transactionCount} </p>
              <p>Total Spent: ${data.totalAmount.toFixed(2)} </p>
            </div>
            
          </div>
        );
      })}
    </div>
  );
};

export default MonthlyBreakdown;