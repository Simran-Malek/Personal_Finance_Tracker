import { useState } from "react";
import { toast } from "react-toastify";
import UseFinance from "../hooks/UseFinance";

const Budget = () => {
  const { budgets, expenses, addBudget, deleteBudget } = UseFinance();

  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Get current month's expenses
  const monthlyExpenses = expenses.filter((expense) => {
    if (!expense.date) return false;

    const [year, month] = expense.date.split("-").map(Number);

    return (
      month === currentMonth + 1 &&
      year === currentYear
    );
  });

  // Add or update budget
  const handleAddBudget = (e) => {
    e.preventDefault();

    if (!category || !amount) {
      toast.error("Please fill all fields!");
      return;
    }

    if (Number(amount) <= 0) {
      toast.error("Budget must be greater than zero!");
      return;
    }

    const newBudget = {
      id: Date.now(),
      category,
      amount: Number(amount)
    };

    addBudget(newBudget);

    setCategory("");
    setAmount("");

    toast.success("Budget saved successfully!");
  };

  // Delete budget
  const handleDeleteBudget = (id) => {
    deleteBudget(id);
    toast.success("Budget deleted successfully!");
  };

  // Calculate spending for a category
  const getSpentAmount = (category) => {
    return monthlyExpenses
      .filter((expense) => expense.category === category)
      .reduce(
        (total, expense) => total + Number(expense.amount),
        0
      );
  };

  return (
    <div className="page-container">

      <h1>Budget Management</h1>
      <p>Set and manage your monthly spending limits.</p>

      {/* Budget Form */}
      <form onSubmit={handleAddBudget}>

        <div>
          <label>Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Education">Education</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label>Monthly Budget Amount</label>

          <input
            type="number"
            placeholder="Enter budget amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0.01"
            step="0.01"
          />
        </div>

        <button type="submit">Save Budget</button>

      </form>

      {/* Monthly Budget Alerts */}
      <h2>Monthly Budget Alerts</h2>

      {budgets.map((budget) => {
        const spent = getSpentAmount(budget.category);
        const remaining = Number(budget.amount) - spent;
        const percentage = (spent / Number(budget.amount)) * 100;

        if (percentage >= 100) {
          return (
            <div className="budget-alert danger" key={budget.id}>
              ⚠️ Budget exceeded for {budget.category}!
              You have spent ₹{spent} against a budget of ₹{budget.amount}.
            </div>
          );
        }

        if (percentage >= 80) {
          return (
            <div className="budget-alert warning" key={budget.id}>
              ⚠️ You have used {percentage.toFixed(1)}% of your
              {budget.category} budget. Only ₹{remaining.toFixed(2)} remaining.
            </div>
          );
        }

        return null;
      })}

      {/* Budget Table */}
      <h2>Your Monthly Budgets</h2>

      <div className="table-container">

        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Budget</th>
              <th>Spent</th>
              <th>Remaining</th>
              <th>Progress</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {budgets.length === 0 ? (
              <tr>
                <td colSpan="6">No budgets added yet.</td>
              </tr>
            ) : (
              budgets.map((budget) => {

                const spent = getSpentAmount(budget.category);
                const remaining = Number(budget.amount) - spent;

                const percentage =
                  (spent / Number(budget.amount)) * 100;

                const progress = Math.min(percentage, 100);

                return (
                  <tr key={budget.id}>

                    <td>{budget.category}</td>

                    <td>₹{Number(budget.amount).toFixed(2)}</td>

                    <td>₹{spent.toFixed(2)}</td>

                    <td
                      style={{
                        color: remaining < 0 ? "red" : "green"
                      }}
                    >
                      ₹{remaining.toFixed(2)}
                    </td>

                    <td>
                      <div className="budget-progress">
                        <div
                          className={`budget-progress-bar ${
                            percentage >= 100
                              ? "exceeded"
                              : percentage >= 80
                              ? "warning"
                              : ""
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>

                      <small>{percentage.toFixed(1)}%</small>
                    </td>

                    <td>
                      <button
                        type="button"
                        onClick={() => handleDeleteBudget(budget.id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                );
              })
            )}

          </tbody>
        </table>

      </div>

    </div>
  );
};

export default Budget;