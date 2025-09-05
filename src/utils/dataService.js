export const fetchCustomers = async () => {
  const response = await fetch('/data/customers.json');
  if (!response.ok) {
    throw new Error(`Failed to load customers: ${response.status}`);
  }
  return response.json();
};

export const fetchTransactions = async () => {
  const response = await fetch('/data/transactions.json');
  if (!response.ok) {
    throw new Error(`Failed to load transactions: ${response.status}`);
  }
  return response.json();
};