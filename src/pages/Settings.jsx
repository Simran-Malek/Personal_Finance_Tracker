import { toast } from "react-toastify";
import UseFinance from "../hooks/UseFinance";

const Settings = () => {
  const {
    expenses,
    income,
    budgets,
    setExpenses,
    setIncome,
    setBudgets
  } = UseFinance();

  const exportJSON = () => {
    const data = {
      expenses,
      income,
      budgets
    };

    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "finance-data.json";
    link.click();

    URL.revokeObjectURL(url);

    toast.success("JSON exported successfully!");
  };

  const exportCSV = () => {
    if (expenses.length === 0) {
      toast.error("No expenses available to export!");
      return;
    }

    const headers = ["Title", "Amount", "Category", "Date"];

    const rows = expenses.map((expense) => [
      expense.title,
      expense.amount,
      expense.category,
      expense.date
    ]);

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "expenses.csv";
    link.click();

    URL.revokeObjectURL(url);

    toast.success("CSV exported successfully!");
  };

  const clearAllData = () => {
    const confirmDelete = window.confirm(
      "Are you sure? This will permanently delete all your financial data."
    );

    if (confirmDelete) {
      setExpenses([]);
      setIncome([]);
      setBudgets([]);

      toast.success("All financial data cleared!");
    }
  };

  return (
    <div className="page-container">

      <h1>Settings</h1>
      <p>Manage your application data and preferences.</p>

      <div className="settings-section">

        <h2>Export Data</h2>

        <button onClick={exportJSON}>
          Export All Data (JSON)
        </button>

        <button onClick={exportCSV}>
          Export Expenses (CSV)
        </button>

        <hr />

        <h2>Clear Data</h2>

        <p>
          This option will delete all expenses, income and budgets.
        </p>

        <button onClick={clearAllData}>
          Clear All Data
        </button>

      </div>

    </div>
  );
};

export default Settings;