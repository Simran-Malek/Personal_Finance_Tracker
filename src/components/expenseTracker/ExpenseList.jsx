import { Pencil, Trash2 } from "lucide-react";

const ExpenseList = ({ expenses, onDeleteExpense, onEditExpense }) => {

  if (expenses.length === 0) {
    return (
      <div className="expense-list-container">
        <h2>Recent Expenses</h2>
        <p>No expenses found. Add your first expense!</p>
      </div>
    );
  }

  return (
    <div className="expense-list-container">

      <h2>Recent Expenses</h2>

      <div className="table-container">

        <table className="expense-table">

          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Payment Method</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((item) => (
              <tr key={item.id}>

                <td>{item.title}</td>

                <td>₹{Number(item.amount).toLocaleString("en-IN")}</td>

                <td>{item.category}</td>

                <td>{item.date}</td>

                <td>{item.paymentMethod}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => onEditExpense(item)}
                    title="Edit Expense"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteExpense(item.id)}
                    title="Delete Expense"
                  >
                    <Trash2 size={17} />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ExpenseList;