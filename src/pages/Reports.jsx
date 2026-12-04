import { useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line
} from "recharts";

import UseFinance from "../hooks/UseFinance";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#9333ea",
  "#0891b2",
  "#64748b"
];

const Reports = () => {

  const { expenses, income } = UseFinance();

  // Current month
  const today = new Date();

  const [selectedMonth, setSelectedMonth] = useState(
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`
  );

  // Generate last 6 months for dropdown
  const monthOptions = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth() - index,
      1
    );

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");

    return {
      value: `${year}-${month}`,
      label: date.toLocaleString("en-IN", {
        month: "long",
        year: "numeric"
      })
    };
  });

  // Filter transactions for selected month
  const monthlyExpenses = expenses.filter(
    (expense) => expense.date?.startsWith(selectedMonth)
  );

  const monthlyIncome = income.filter(
    (item) => item.date?.startsWith(selectedMonth)
  );

  // Calculate totals
  const totalExpense = monthlyExpenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  const totalIncome = monthlyIncome.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  const savings = totalIncome - totalExpense;

  // Category-wise expenses
  const categoryExpenses = monthlyExpenses.reduce(
    (result, expense) => {
      const category = expense.category || "Other";

      result[category] =
        (result[category] || 0) + Number(expense.amount);

      return result;
    },
    {}
  );

  const pieData = Object.entries(categoryExpenses).map(
    ([category, amount]) => ({
      name: category,
      value: amount
    })
  );

  // Highest spending category
  const highestCategory = pieData.length > 0
    ? pieData.reduce((highest, current) =>
        current.value > highest.value ? current : highest
      )
    : null;

  // Income vs Expense comparison
  const comparisonData = [
    {
      name: "Income",
      amount: totalIncome
    },
    {
      name: "Expenses",
      amount: totalExpense
    }
  ];

  // Daily expense trend
  const dailyExpenses = monthlyExpenses.reduce(
    (result, expense) => {
      const date = expense.date || "Unknown";

      result[date] =
        (result[date] || 0) + Number(expense.amount);

      return result;
    },
    {}
  );

  const lineData = Object.entries(dailyExpenses)
    .map(([date, amount]) => ({
      date,
      amount
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // Last 6 months comparison
  const monthlyComparison = monthOptions
    .slice()
    .reverse()
    .map((month) => {

      const monthExpense = expenses
        .filter((item) => item.date?.startsWith(month.value))
        .reduce(
          (total, item) => total + Number(item.amount),
          0
        );

      const monthIncome = income
        .filter((item) => item.date?.startsWith(month.value))
        .reduce(
          (total, item) => total + Number(item.amount),
          0
        );

      return {
        month: month.label.split(" ")[0],
        Income: monthIncome,
        Expenses: monthExpense
      };
    });

  return (
    <div className="page-container">

      <h1>Reports & Analytics</h1>
      <p>Analyze your income and spending patterns.</p>

      {/* Month Selector */}
      <div className="report-month-selector">

        <label>Select Month: </label>

        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          {monthOptions.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>

      </div>

      {/* Summary Cards */}
      <div className="summary-container">

        <div className="summary-card">
          <p>Monthly Income</p>
          <h2>₹{totalIncome.toFixed(2)}</h2>
        </div>

        <div className="summary-card">
          <p>Monthly Expenses</p>
          <h2>₹{totalExpense.toFixed(2)}</h2>
        </div>

        <div className="summary-card">
          <p>Monthly Savings</p>
          <h2 style={{ color: savings < 0 ? "red" : "green" }}>
            ₹{savings.toFixed(2)}
          </h2>
        </div>

      </div>

      {/* Highest Spending Category */}
      <div className="report-summary">

        <h2>Spending Insights</h2>

        {highestCategory ? (
          <p>
            Highest Spending Category: <strong>{highestCategory.name}</strong>
            {" "} (₹{highestCategory.value.toFixed(2)})
          </p>
        ) : (
          <p>No expenses recorded for this month.</p>
        )}

        <p>Income Transactions: {monthlyIncome.length}</p>

        <p>Expense Transactions: {monthlyExpenses.length}</p>

      </div>

      {/* Pie Chart */}
      <div className="chart-card">

        <h2>Category-wise Expenses</h2>

        {pieData.length === 0 ? (
          <p>No expense data available for this month.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >

                {pieData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}

              </Pie>

              <Tooltip formatter={(value) => `₹${value}`} />

              <Legend />

            </PieChart>

          </ResponsiveContainer>
        )}

      </div>

      {/* Income vs Expense Chart */}
      <div className="chart-card">

        <h2>Monthly Income vs Expenses</h2>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={comparisonData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip formatter={(value) => `₹${value}`} />

            <Legend />

            <Bar dataKey="amount" fill="#2563eb" name="Amount" />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Six Month Comparison */}
      <div className="chart-card">

        <h2>Last 6 Months Comparison</h2>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={monthlyComparison}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip formatter={(value) => `₹${value}`} />

            <Legend />

            <Bar dataKey="Income" fill="#16a34a" />

            <Bar dataKey="Expenses" fill="#dc2626" />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Daily Expense Trend */}
      <div className="chart-card">

        <h2>Daily Expense Trend</h2>

        {lineData.length === 0 ? (
          <p>No expense data available for this month.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={lineData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="date" />

              <YAxis />

              <Tooltip formatter={(value) => `₹${value}`} />

              <Legend />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#16a34a"
                strokeWidth={3}
                name="Daily Expenses"
              />

            </LineChart>

          </ResponsiveContainer>
        )}

      </div>

    </div>
  );
};

export default Reports;