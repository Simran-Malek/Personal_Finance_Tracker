import { useState, useEffect } from "react";

const ExpenseForm = ({ onAddExpense, editingExpense }) => {

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    paymentMethod: "",
    description: ""
  });

  // Load existing expense when editing
  useEffect(() => {
    if (editingExpense) {
      setExpense({
        title: editingExpense.title || "",
        amount: editingExpense.amount || "",
        category: editingExpense.category || "",
        date: editingExpense.date || "",
        paymentMethod: editingExpense.paymentMethod || "",
        description: editingExpense.description || ""
      });
    } else {
      setExpense({
        title: "",
        amount: "",
        category: "",
        date: "",
        paymentMethod: "",
        description: ""
      });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setExpense({
      ...expense,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !expense.title ||
      !expense.amount ||
      !expense.category ||
      !expense.date ||
      !expense.paymentMethod
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (Number(expense.amount) <= 0) {
      alert("Amount must be greater than zero");
      return;
    }

    onAddExpense({
      ...expense,
      id: editingExpense ? editingExpense.id : Date.now(),
      amount: Number(expense.amount)
    });

    setExpense({
      title: "",
      amount: "",
      category: "",
      date: "",
      paymentMethod: "",
      description: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">

      <div>
        <label>Expense Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter expense title"
          value={expense.title}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Amount (₹)</label>
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={expense.amount}
          onChange={handleChange}
          min="0.01"
          step="0.01"
        />
      </div>

      <div>
        <label>Category</label>
        <select
          name="category"
          value={expense.category}
          onChange={handleChange}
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
        <label>Date</label>
        <input
          type="date"
          name="date"
          value={expense.date}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Payment Method</label>
        <select
          name="paymentMethod"
          value={expense.paymentMethod}
          onChange={handleChange}
        >
          <option value="">Select Payment Method</option>
          <option value="Cash">Cash</option>
          <option value="UPI">UPI</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Debit Card">Debit Card</option>
          <option value="Net Banking">Net Banking</option>
        </select>
      </div>

      <div>
        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter description (optional)"
          value={expense.description}
          onChange={handleChange}
        />
      </div>

      <button type="submit">
        {editingExpense ? "Update Expense" : "Add Expense"}
      </button>

    </form>
  );
};

export default ExpenseForm;