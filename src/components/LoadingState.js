import React from 'react';

const LoadingState = () => {
  return (
    <div className="loading-state">
      <div className="spinner"></div>
      <h3>Loading customer data...</h3>
      <p>Please wait while we fetch the latest information.</p>
    </div>
  );
};

export default LoadingState;