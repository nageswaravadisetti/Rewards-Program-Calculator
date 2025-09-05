# React Rewards Program Calculator

A complete React.js implementation of the Rewards Program Calculator with the same look, feel, and functionality as the original vanilla JavaScript version.

## Features

- **Customer Selection**: Dropdown to select customers with auto-selection of first customer
- **Date Filtering**: "Last 3 Months" default view with month/year dropdown filters
- **Customer Summary**: Total and period reward points with transaction counts
- **Monthly Breakdown**: Reward points grouped by month with transaction details
- **Transaction Details**: Complete transaction table with points breakdown
- **Responsive Design**: Mobile-first CSS matching original styling
- **Loading & Error States**: Professional loading spinners and error handling
- **Font Awesome Icons**: Same icons as original app

## Business Rules

- 2 points for every dollar spent over $100
- 1 point for every dollar spent between $50-$100
- 0 points for amounts under $50

## Getting Started

### Option 1: Fix npm cache and install normally
```bash
# Fix npm cache permissions (run in terminal with sudo access)
sudo chown -R $(whoami) ~/.npm

# Then install and run
cd react-rewards-complete
npm install
npm start
```

### Option 2: Use yarn instead
```bash
cd react-rewards-complete
yarn install
yarn start
```

### Option 3: Clear npm cache manually
```bash
rm -rf ~/.npm
cd react-rewards-complete
npm install
npm start
```

## Project Structure

```
src/
├── components/
│   ├── Header.js              # App header with title and description
│   ├── LoadingState.js        # Loading spinner component
│   ├── ErrorState.js          # Error display component
│   ├── Filters.js             # Customer and date filter controls
│   ├── CustomerSummary.js     # Customer info and summary cards
│   ├── MonthlyBreakdown.js    # Monthly reward points breakdown
│   └── TransactionDetails.js  # Transaction table with points breakdown
├── utils/
│   ├── rewardCalculator.js    # Business logic for point calculations
│   └── dataService.js         # Data fetching utilities
├── App.js                     # Main application component
├── App.css                    # Complete styling (copied from original)
├── App.test.js                # Jest unit tests
└── index.js                   # React entry point
```

## Architecture

- **React 18**: Modern React with hooks (useState, useEffect)
- **Component-based**: Modular components for each UI section
- **Utility Functions**: Separated business logic and data services
- **CSS Styling**: Exact same styles as vanilla JavaScript version
- **Font Awesome**: CDN-loaded icons matching original design
- **Jest Testing**: Comprehensive unit tests for business logic
- **Error Handling**: Proper loading states and error boundaries

## Key Features Matching Original

1. **Same Visual Design**: Identical CSS styling and layout
2. **Customer Dropdown**: Auto-selects first customer on load
3. **Date Filtering**: "Last 3 Months" default with month/year options
4. **Summary Cards**: Total points, period points, transaction counts
5. **Monthly Breakdown**: Points by month with transaction details
6. **Transaction Table**: Date, amount, points, and breakdown columns
7. **Responsive Layout**: Mobile-friendly design
8. **Loading States**: Professional loading and error handling
9. **Font Awesome Icons**: Same icons throughout the interface
10. **Project Screenshots**:

![Header and Filter](./images/header_filter.jpg)  

![Monthly Reward Points](./public/images/header_filter.jpg)  

![Transaction Details](./public/images/transaction_details.jpg)

![Test Result](./public/images/test_result.jpg)

The React version provides identical functionality and appearance while leveraging modern React patterns for better maintainability and performance.