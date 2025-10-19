import BudgetItem from "./BudgetItem";

export default function BudgetList({ budgets, fetchBudgets }) {
  return (
    <div>
      {budgets.map(b => (
        <BudgetItem key={b._id} budget={b} fetchBudgets={fetchBudgets} />
      ))}
    </div>
  );
}
