import { useState } from "react";
import { toast } from "react-toastify";
import AddExpense from "../components/expenseTracker/AddExpense";
import ExpenseList from "../components/expenseTracker/ExpenseList";
import UseFinance from "../hooks/UseFinance";

const Expenses = () => {
  const {
    expenses,
    addExpense,
    deleteExpense,
    updateExpense
  } = UseFinance();

  const [editingExpense, setEditingExpense] = useState(null);

  // Search, Filter and Sort States
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // Add or Update Expense
  const handleAddExpense = (expense) => {
    if (editingExpense) {
      updateExpense({
        ...expense,
        id: editingExpense.id
      });

      setEditingExpense(null);
      toast.success("Expense updated successfully!");
    } else {
      addExpense({
        ...expense,
        id: Date.now()
      });

      toast.success("Expense added successfully!");
    }
  };

  // Delete Expense
  const handleDeleteExpense = (id) => {
    deleteExpense(id);
    toast.success("Expense deleted successfully!");
  };

  // Edit Expense
  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
  };

  // Search and Filter
  let filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      expense.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  filteredExpenses.sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.date) - new Date(a.date);
    }

    if (sortBy === "oldest") {
      return new Date(a.date) - new Date(b.date);
    }

    if (sortBy === "high") {
      return Number(b.amount) - Number(a.amount);
    }

    if (sortBy === "low") {
      return Number(a.amount) - Number(b.amount);
    }

    return 0;
  });

  return (
    <div className="page-container">

      <h1>Expenses</h1>
      <p>Manage all your expenses here.</p>

      <AddExpense
        onAddExpense={handleAddExpense}
        editingExpense={editingExpense}
      />

      {/* Search, Filter and Sort */}
      <div className="expense-list-container">

        <h2>Manage Expenses</h2>

        <div className="expense-controls">

          <input
            type="text"
            placeholder="Search expense..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Health">Health</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="high">Amount: High to Low</option>
            <option value="low">Amount: Low to High</option>
          </select>

        </div>

        <ExpenseList
          expenses={filteredExpenses}
          onDeleteExpense={handleDeleteExpense}
          onEditExpense={handleEditExpense}
        />

      </div>

    </div>
  );
};

export default Expenses;