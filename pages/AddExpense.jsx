import { useState, useEffect } from "react";
import axios from "axios";
import ExpenseForm from "../components/expenseForm";
import ExpenseList from "../components/expenseList";

export default function AddExpense() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="add-expense-page">
      <h1>💸 Manage Expenses</h1>
      <ExpenseForm fetchExpenses={fetchExpenses} />
      <ExpenseList expenses={expenses} fetchExpenses={fetchExpenses} />
    </div>
  );
}

