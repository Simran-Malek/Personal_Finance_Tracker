import { useState } from "react";
import { toast } from "react-toastify";
import UseFinance from "../hooks/UseFinance";

const Income = () => {
  const { income, addIncome, deleteIncome } = UseFinance();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const handleAddIncome = (e) => {
    e.preventDefault();

    if (!title || !amount || !date) {
      toast.error("Please fill all fields!");
      return;
    }

    if (Number(amount) <= 0) {
      toast.error("Amount must be greater than zero!");
      return;
    }

    const newIncome = {
      id: Date.now(),
      title,
      amount: Number(amount),
      date
    };

    addIncome(newIncome);

    setTitle("");
    setAmount("");
    setDate("");

    toast.success("Income added successfully!");
  };

  const handleDeleteIncome = (id) => {
    deleteIncome(id);
    toast.success("Income deleted successfully!");
  };

  return (
    <div className="page-container">

      <h1>Income Management</h1>
      <p>Manage your income transactions.</p>

      <form className="income-form" onSubmit={handleAddIncome}>

        <div>
          <label>Income Title</label>
          <input
            type="text"
            placeholder="Enter income title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label>Amount</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div>
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button type="submit">Add Income</button>

      </form>

      <h2>Income Transactions</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {income.length === 0 ? (
              <tr>
                <td colSpan="4">No income records found.</td>
              </tr>
            ) : (
              income.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>₹{item.amount}</td>
                  <td>{item.date}</td>
                  <td>
                    <button
                      onClick={() => handleDeleteIncome(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Income;