export const calculateRewardPoints = (amount) => {
  if (typeof amount !== 'number' || amount < 0) return 0;
  
  let points = 0;
  if (amount > 100) {
    points += Math.floor((amount - 100) * 2);
  }
  if (amount > 50) {
    points += Math.floor(Math.min(amount, 100) - 50);
  }
  return points;
};

export const calculateMonthlyBreakdown = (transactions) => {
  return transactions.reduce((acc, transaction) => {
    const date = new Date(transaction.date);
    const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    
    if (!acc[monthYear]) {
      acc[monthYear] = {
        points: 0,
        transactionCount: 0,
        totalAmount: 0
      };
    }
    
    acc[monthYear].points += calculateRewardPoints(transaction.amount);
    acc[monthYear].transactionCount++;
    acc[monthYear].totalAmount += transaction.amount;
    
    return acc;
  }, {});
};

export const formatMonthYear = (monthYear) => {
  const [year, month] = monthYear.split('-');
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
};