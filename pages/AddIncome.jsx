// src/pages/AddIncome.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import IncomeForm from "../components/IncomeForm";
import IncomeList from "../components/IncomeList";

export default function AddIncome() {
  const [incomes, setIncomes] = useState([]);

  // Fetch all incomes
  const fetchIncomes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/incomes");
      setIncomes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Call once on mount
  useEffect(() => {
    fetchIncomes();
  }, []);

  // Update achievements after adding income
  const updateIncomeAchievements = async (incomeAmount) => {
    try {
      // First income added
      if (incomes.length === 0) {
        await axios.post("http://localhost:5000/api/achievements", {
          title: "First Income Added",
          description: "You added your first income source!",
          type: "income",
          target: 1,
          progress: 1
        });
      }

      // Example: Total income goal (₹10000)
      await axios.post("http://localhost:5000/api/achievements", {
        title: "Income Target Achieved",
        description: `You earned ₹${incomeAmount}!`,
        type: "income",
        target: 10000,
        progress: incomeAmount
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>💰 Manage Incomes</h1>
      <IncomeForm fetchIncomes={fetchIncomes} updateAchievements={updateIncomeAchievements} />
      <IncomeList incomes={incomes} fetchIncomes={fetchIncomes} />
    </div>
  );
}
