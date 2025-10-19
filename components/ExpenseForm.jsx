import { useState } from "react";
import axios from "axios";

export default function ExpenseForm({ fetchExpenses }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  // Achievement update function
  const updateAchievements = async (expenseAmount) => {
    try {
      // First Expense achievement
      await axios.post("http://localhost:5000/api/achievements", {
        title: "First Expense Added",
        description: "You made your first expense!",
        type: "expense",
        target: 1,
        progress: 1
      });

      // Example: Monthly spending target
      await axios.post("http://localhost:5000/api/achievements", {
        title: "Monthly Spending Target",
        description: `Spent ₹${expenseAmount} this month`,
        type: "expense",
        target: 5000, // adjust according to your logic
        progress: expenseAmount
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Add expense
      await axios.post("http://localhost:5000/api/expenses", {
        title,
        amount,
        category,
        description
      });

      // Update achievements
      await updateAchievements(Number(amount));

      // Refresh list
      fetchExpenses();

      // Clear form
      setTitle("");
      setAmount("");
      setCategory("");
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        required
      />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
        required
      />
      <input
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Category"
        required
      />
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      />
      <button type="submit">Add Expense</button>
    </form>
  );
}
