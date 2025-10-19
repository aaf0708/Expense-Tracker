// src/pages/BudgetGoals.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import BudgetForm from "../components/BudgetForm";
import BudgetList from "../components/BudgetList";

export default function BudgetGoals() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBudgets = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/budgets");
      setBudgets(res.data);
    } catch (err) {
      console.error("Error fetching budgets:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const totalGoal = budgets.reduce((sum, b) => sum + Number(b.goalAmount || 0), 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>🎯 Budget Goals</h1>

      <div style={styles.summaryCard}>
        <h2>Total Budget Goal: ₹{totalGoal}</h2>
        <p>{budgets.length} {budgets.length === 1 ? "Category" : "Categories"}</p>
      </div>

      <div style={styles.section}>
        <h3>Add a New Goal</h3>
        <BudgetForm fetchBudgets={fetchBudgets} />
      </div>

      <div style={styles.section}>
        <h3>Your Budget Goals</h3>
        {loading ? (
          <p>Loading...</p>
        ) : budgets.length === 0 ? (
          <p>No budgets yet — set your first goal!</p>
        ) : (
          <BudgetList budgets={budgets} fetchBudgets={fetchBudgets} />
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
    margin: "auto",
    fontFamily: "Poppins, sans-serif",
  },
  header: {
    textAlign: "center",
    color: "#3b82f6",
  },
  summaryCard: {
    background: "#eef6ff",
    padding: "15px",
    borderRadius: "12px",
    textAlign: "center",
    marginBottom: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  section: {
    marginBottom: "25px",
  },
};
