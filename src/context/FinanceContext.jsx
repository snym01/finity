import { createContext, useContext, useState } from "react";

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: "income",
      amount: 1500,
      category: "returns",
      date: "2026-12-15",
      note: "income",
    },
    {
      id: 2,
      type: "expense",
      amount: 500,
      category: "household",
      date: "2026-12-15",
      note: "repairs",
    },
    {
      id: 3,
      type: "expense",
      amount: 500,
      category: "food",
      date: "2026-12-15",
      note: "lunch",
    },
  ]);
  function deleteTransaction(id) {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id),
    );
  }
  function addTransaction(newTransaction) {
    setTransactions((prev) => [...prev, { ...newTransaction, id: Date.now() }]);
  }
  return (
    <FinanceContext.Provider
      value={{ transactions, deleteTransaction, addTransaction }}
    >
      {children}
    </FinanceContext.Provider>
  );
}
export function useFinance() {
  return useContext(FinanceContext);
}
