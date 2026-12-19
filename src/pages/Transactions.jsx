import { useFinance } from "../context/FinanceContext";
import { useState } from "react";

function dateToday() {
  return new Date().toLocaleDateString("en-CA");
}

function Transactions() {
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(dateToday);
  const [type, setType] = useState("expense");
  const { transactions, deleteTransaction, addTransaction } = useFinance();

  function handleAddTransaction() {
    const newTransaction = {
      note: note,
      amount: Number(amount),
      category: category.trim(),
      date: date,
      type: type,
    };

    if (
      newTransaction.amount === 0 ||
      newTransaction.category() === "" ||
      newTransaction.date === ""
    ) {
      return;
    }

    addTransaction(newTransaction);

    setAmount("");
    setNote("");
    setCategory("");
    setDate(dateToday());
    setType("expense");
  }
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
      <button onClick={handleAddTransaction}>Add</button>

      <h3>Total:{transactions.length}</h3>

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
