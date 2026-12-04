import SummaryCard from "../components/common/SummaryCard";
import UseFinance from "../hooks/UseFinance";
import {
  Wallet,
  TrendingUp,
  TrendingDown
} from "lucide-react";

const DashBoard = () => {
  const {
    expenses,
    income,
    totalExpense,
    totalIncome,
    balance
  } = UseFinance();

  return (
    <div className="page-container">

      <h1>Dashboard</h1>
      <p>Welcome to your Personal Finance Tracker!</p>

      {/* Summary Cards */}
      <div className="summary-container">

        <SummaryCard
          title="Total Balance"
          amount={balance}
          icon={<Wallet size={25} />}
          color="#2563eb"
        />

        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          icon={<TrendingUp size={25} />}
          color="#16a34a"
        />

        <SummaryCard
          title="Total Expenses"
          amount={totalExpense}
          icon={<TrendingDown size={25} />}
          color="#dc2626"
        />

      </div>

      {/* Recent Expenses */}
      <div className="recent-expenses">

        <h2>Recent Expenses</h2>

        {expenses.length === 0 ? (
          <p>No expenses available.</p>
        ) : (
          expenses.slice(-5).reverse().map((expense) => (
            <div key={expense.id}>
              <span>{expense.title}</span>
              <strong>₹{expense.amount}</strong>
            </div>
          ))
        )}

      </div>

      {/* Recent Income */}
      <div className="recent-expenses">

        <h2>Recent Income</h2>

        {income.length === 0 ? (
          <p>No income available.</p>
        ) : (
          income.slice(-5).reverse().map((item) => (
            <div key={item.id}>
              <span>{item.title}</span>
              <strong>₹{item.amount}</strong>
            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default DashBoard;