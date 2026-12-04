import ExpenseForm from "./ExpenseForm";

const AddExpense = ({ onAddExpense, editingExpense }) => {
  return (
    <div className="add-expense-container">

      <div className="section-heading">
        <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>
        <p>
          {editingExpense
            ? "Update your expense details below."
            : "Enter your expense details below."}
        </p>
      </div>

      <ExpenseForm
        onAddExpense={onAddExpense}
        editingExpense={editingExpense}
      />

    </div>
  );
};

export default AddExpense;