import React, { useState, useEffect } from 'react';
import './App.css';
import { fetchCustomers, fetchTransactions } from './utils/dataService';
import Header from './components/Header';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import Filters from './components/Filters';
import CustomerSummary from './components/CustomerSummary';
import MonthlyBreakdown from './components/MonthlyBreakdown';
import TransactionDetails from './components/TransactionDetails';

function App() {
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [dateFilter, setDateFilter] = useState({ month: 'last3', year: '2025' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [customersData, transactionsData] = await Promise.all([
          fetchCustomers(),
          fetchTransactions()
        ]);
        setCustomers(customersData);
        setTransactions(transactionsData);
        
        // Auto-select first customer
        if (customersData.length > 0) {
          setSelectedCustomer(customersData[0].customerId);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filterTransactionsByDate = (transactions, filter) => {
    if (filter.month === 'last3') {
      const now = new Date();
      const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
      return transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate >= threeMonthsAgo && transactionDate <= now;
      });
    }

    return transactions.filter(t => {
      const transactionDate = new Date(t.date);
      const transactionMonth = String(transactionDate.getMonth() + 1).padStart(2, '0');
      const transactionYear = String(transactionDate.getFullYear());

      const monthMatches = !filter.month || transactionMonth === filter.month;
      const yearMatches = !filter.year || transactionYear === filter.year;

      return monthMatches && yearMatches;
    });
  };

  const getSelectedPeriodLabel = (filter) => {
    if (filter.month === 'last3') return 'Last 3 Months';
    
    const monthNames = {
      '01': 'January', '02': 'February', '03': 'March', '04': 'April',
      '05': 'May', '06': 'June', '07': 'July', '08': 'August',
      '09': 'September', '10': 'October', '11': 'November', '12': 'December'
    };
    
    if (filter.month && filter.year) {
      return `${monthNames[filter.month]} ${filter.year}`;
    }
    if (filter.year) {
      return `Year ${filter.year}`;
    }
    return 'All Time';
  };

  if (loading) {
    return (
      <div className="container">
        <Header />
        <LoadingState />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <Header />
        <ErrorState error={error} />
      </div>
    );
  }

  const selectedCustomerData = customers.find(c => c.customerId === selectedCustomer);
  const customerTransactions = transactions.filter(t => t.customerId === selectedCustomer);
  const filteredTransactions = filterTransactionsByDate(customerTransactions, dateFilter);

  return (
    <div className="container">
      <Header />
      
      <Filters
        selectedCustomer={selectedCustomer}
        onCustomerChange={setSelectedCustomer}
        customers={customers}
        dateFilter={dateFilter}
        onDateFilterChange={(newFilter) => {
          if (newFilter.month === 'last3') {
            setDateFilter({ month: 'last3', year: '2025' });
          } else {
            setDateFilter(newFilter);
          }
        }}
      />

      {selectedCustomerData && (
        <>
          <CustomerSummary
            customer={selectedCustomerData}
            transactions={filteredTransactions}
            selectedPeriod={getSelectedPeriodLabel(dateFilter)}
          />

          <MonthlyBreakdown transactions={filteredTransactions} />

          <TransactionDetails transactions={filteredTransactions} />
        </>
      )}

      {!selectedCustomerData && (
        <div className="no-data-state">
          <div className="no-data-content">
            <i className="fas fa-user-plus"></i>
            <h3>Select a Customer</h3>
            <p>Please select a customer from the dropdown above to view their reward points and transaction history.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;