import { useFinance } from "../context/FinanceContext";
import { useState } from "react";

function Transactions() {
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("expense");
  const { transactions, deleteTransaction, addTransaction } = useFinance();

  return (
    <>
      <h1>Transactions</h1>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="note"
      />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="amount"
      />
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="category"
      />
      <select
        name="type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="expense">expense</option>
        <option value="income">income</option>
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <h3>Total:{transactions.length}</h3>

      <button
        onClick={() =>
          addTransaction({
            type: "income",
            amount: 1500,
            category: "returns",
            date: "2026-12-15",
            note: "income",
          })
        }
      >
        test
      </button>
      {transactions.map((transaction) => (
        <p key={transaction.id}>
          <button onClick={() => deleteTransaction(transaction.id)}>
            delete
          </button>
          {transaction.note}, {transaction.category}, {transaction.amount}
        </p>
      ))}
    </>
  );
}

export default Transactions;
