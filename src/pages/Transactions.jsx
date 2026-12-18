import { useFinance } from "../context/FinanceContext";

function Transactions() {
  const { transactions, deleteTransaction } = useFinance();
  return (
    <>
      <h1>Transactions</h1>
      <h3>Total:{transactions.length}</h3>
      {transactions.map((transaction) => (
        <p key={transaction.id}>
          <button onClick={() => deleteTransaction(transaction.id)}>delete</button>
          {transaction.note}, {transaction.category}, {transaction.amount}
        </p>
      ))}
    </>
  );
}

export default Transactions;
