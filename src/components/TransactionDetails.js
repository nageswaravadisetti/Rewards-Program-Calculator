import React from 'react';
import { calculateRewardPoints } from '../utils/rewardCalculator';
import usePagination from '../hooks/usePagination';
import Pagination from './Pagination';

const TransactionDetails = ({ transactions }) => {
  const { currentPage, totalPages, paginatedData, goToPage } = usePagination(transactions, 5);
  if (transactions.length === 0) {
    return (
      <div className="transaction-details">
        <h2>
          <i className="fas fa-receipt"></i>
          Transaction Details
        </h2>
        <div className="no-data-state">
          <div className="no-data-content">
            <i className="fas fa-receipt"></i>
            <h3>No Transactions Found</h3>
            <p>No transactions match the selected criteria.</p>
            <p>Try adjusting your filters or selecting a different customer.</p>
          </div>
        </div>
      </div>
    );
  }

  const getPointsBreakdown = (amount) => {
    const points = calculateRewardPoints(amount);
    if (points === 0) return 'No points earned';
    
    let breakdown = [];
    if (amount > 100) {
      const highTierPoints = Math.floor((amount - 100) * 2);
      breakdown.push(`${highTierPoints} pts (2x over $100)`);
    }
    if (amount > 50) {
      const lowTierAmount = Math.min(amount, 100) - 50;
      const lowTierPoints = Math.floor(lowTierAmount);
      breakdown.push(`${lowTierPoints} pts (1x $50-$100)`);
    }
    
    return breakdown.join(' + ');
  };

  return (
    <div className="transaction-details">
      <h2>
        <i className="fas fa-receipt"></i>
        Transaction Details
      </h2>
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Points</th>
            <th>Breakdown</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map(transaction => (
            <tr key={transaction.transactionId}>
              <td className="date-cell">{(transaction.transactionId)}</td>
              <td className="date-cell">
                {new Date(transaction.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </td>
              <td className="amount-cell">${transaction.amount.toFixed(2)}</td>
              <td className="points-cell">{calculateRewardPoints(transaction.amount)}</td>
              <td className="breakdown-cell">{getPointsBreakdown(transaction.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
      />
    </div>
  );
};

export default TransactionDetails;