import React from 'react';
import { calculateRewardPoints } from '../utils/rewardCalculator';

const CustomerSummary = ({ customer, transactions, selectedPeriod }) => {
  if (!customer) return null;

  const totalPoints = transactions.reduce((sum, t) => sum + calculateRewardPoints(t.amount), 0);

  return (
    <div className="customer-summary">
      <h2>
        <i className="fas fa-user-circle"></i>
        {customer.name}
      </h2>
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Reward Points</h3>
          <div className="points-value">{totalPoints}</div>
        </div>
        <div className="summary-card">
          <h3>Selected Period</h3>
          <div className="period-value">{selectedPeriod}</div>
        </div>
        <div className="summary-card">
          <h3>Total Transactions</h3>
          <div className="transaction-count">{transactions.length}</div>
        </div>
      </div>
    </div>
  );
};

export default CustomerSummary;