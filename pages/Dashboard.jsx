import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/expenses');
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const totalExpense = expenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="cards-container">
        <div className="dashboard-card">
          <h3>Total Expenses</h3>
          <p>₹{totalExpense}</p>
        </div>
        <div className="dashboard-card">
          <h3>Recent Expense</h3>
          <p>{expenses[0]?.title || 'No expenses yet'}</p>
        </div>
        <div className="dashboard-card">
          <h3>Budget Remaining</h3>
          <p>₹{10000 - totalExpense}</p>
        </div>
        <div className="dashboard-card">
          <h3>Expenses Count</h3>
          <p>{expenses.length}</p>
        </div>
      </div>

      <div className="expense-list">
        <h2>All Expenses</h2>
        {expenses.length === 0 ? (
          <p>No expenses yet.</p>
        ) : (
          <ul>
            {expenses.map((expense) => (
              <li key={expense._id}>
                <span>{expense.title}</span>
                <span>₹{expense.amount}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
