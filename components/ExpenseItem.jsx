import axios from 'axios';

export default function ExpenseItem({ expense, fetchExpenses }) {
  const handleDelete = async () => {
    await axios.delete(`http://localhost:5000/api/expenses/${expense._id}`);
    fetchExpenses();
  };

  return (
    <div style={{ border: '1px solid gray', margin: '5px', padding: '5px' }}>
      <h3>{expense.title}</h3>
      <p>Amount: ₹{expense.amount}</p>
      <p>Category: {expense.category}</p>
      <p>{expense.description}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
