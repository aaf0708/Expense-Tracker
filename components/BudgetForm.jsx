import { useState } from "react";
import axios from "axios";

export default function BudgetForm({ fetchBudgets }) {
  const [category, setCategory] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [period, setPeriod] = useState("Monthly");

  // Function to update achievements after adding a budget
  const updateBudgetAchievements = async (goalAmount) => {
    try {
      // First Budget Set
      await axios.post("http://localhost:5000/api/achievements", {
        title: "First Budget Set",
        description: "You set your first budget goal!",
        type: "budget",
        target: 1,
        progress: 1
      });

      // Budget Goal Achieved
      await axios.post("http://localhost:5000/api/achievements", {
        title: "Budget Goal Achieved",
        description: "Achieved budget goal!",
        type: "budget",
        target: goalAmount,
        progress: goalAmount
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || !goalAmount) return;

    try {
      await axios.post("http://localhost:5000/api/budgets", { category, goalAmount, period });

      // ✅ Update achievements after adding budget
      await updateBudgetAchievements(Number(goalAmount));

      fetchBudgets(); // Refresh list
      setCategory("");
      setGoalAmount("");
      setPeriod("Monthly");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Goal Amount"
        value={goalAmount}
        onChange={(e) => setGoalAmount(e.target.value)}
        required
      />
      <select value={period} onChange={(e) => setPeriod(e.target.value)}>
        <option value="Weekly">Weekly</option>
        <option value="Monthly">Monthly</option>
        <option value="Yearly">Yearly</option>
      </select>
      <button type="submit">Set Budget</button>
    </form>
  );
}
