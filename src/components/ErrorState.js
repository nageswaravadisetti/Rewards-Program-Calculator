import React from 'react';

const ErrorState = ({ error }) => {
  return (
    <div className="error-state">
      <div className="error-content">
        <i className="fas fa-exclamation-triangle"></i>
        <h3>Error Loading Data</h3>
        <p>{error}</p>
        <p>Please try refreshing the page or contact support if the problem persists.</p>
      </div>
    </div>
  );
};

export default ErrorState;