import axios from 'axios';

export default function IncomeItem({ income, fetchIncomes }) {
  const handleDelete = async () => {
    await axios.delete(`http://localhost:5000/api/incomes/${income._id}`);
    fetchIncomes();
  };

  return (
    <div style={{ border: '1px solid green', margin: '5px', padding: '5px' }}>
      <h3>{income.title}</h3>
      <p>Amount: ₹{income.amount}</p>
      <p>Period: {income.period}</p>
      <p>{income.description}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
