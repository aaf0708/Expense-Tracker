import ExpenseItem from './expenseItem.jsx';

export default function ExpenseList({ expenses, fetchExpenses }) {
  return (
    <div>
      {expenses.map(exp => (
        <ExpenseItem key={exp._id} expense={exp} fetchExpenses={fetchExpenses} />
      ))}
    </div>
  );
}
