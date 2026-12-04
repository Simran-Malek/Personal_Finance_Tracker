import { createContext, useContext, useState, useEffect } from "react";

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {

  // Expenses State
  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  });

  // Income State
  const [income, setIncome] = useState(() => {
    return JSON.parse(localStorage.getItem("income")) || [];
  });

  // Budget State
  const [budgets, setBudgets] = useState(() => {
    return JSON.parse(localStorage.getItem("budgets")) || [];
  });

  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });


  // Save Expenses in LocalStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Save Income in LocalStorage
  useEffect(() => {
    localStorage.setItem("income", JSON.stringify(income));
  }, [income]);

  // Save Budgets in LocalStorage
  useEffect(() => {
    localStorage.setItem("budgets", JSON.stringify(budgets));
  }, [budgets]);

  // Save Theme in LocalStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);

    document.body.classList.toggle("dark-mode", theme === "dark");
  }, [theme]);


  // Toggle Theme
  const toggleTheme = () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  };


  // Add Expense
  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  // Delete Expense
  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Update Expense
  const updateExpense = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === updatedExpense.id ? updatedExpense : item
      )
    );
  };


  // Add Income
  const addIncome = (item) => {
    setIncome((prev) => [...prev, item]);
  };

  // Delete Income
  const deleteIncome = (id) => {
    setIncome((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };


  // Add or Update Budget
  const addBudget = (budget) => {
    setBudgets((prev) => {
      const existing = prev.find(
        (item) => item.category === budget.category
      );

      if (existing) {
        return prev.map((item) =>
          item.category === budget.category ? budget : item
        );
      }

      return [...prev, budget];
    });
  };

  // Delete Budget
  const deleteBudget = (id) => {
    setBudgets((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };


  // Calculate Total Expenses
  const totalExpense = expenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  // Calculate Total Income
  const totalIncome = income.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  // Calculate Available Balance
  const balance = totalIncome - totalExpense;


  return (
    <FinanceContext.Provider
      value={{
        expenses,
        income,
        budgets,

        setExpenses,
        setIncome,
        setBudgets,

        addExpense,
        deleteExpense,
        updateExpense,

        addIncome,
        deleteIncome,

        addBudget,
        deleteBudget,

        totalExpense,
        totalIncome,
        balance,

        // Theme
        theme,
        toggleTheme
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};


// Custom Context Hook
export const useFinance = () => {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error("useFinance must be used inside FinanceProvider");
  }

  return context;
};