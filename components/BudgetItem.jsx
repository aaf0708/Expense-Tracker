import axios from "axios";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function BudgetItem({ budget, fetchBudgets }) {
  const handleDelete = async () => {
    await axios.delete(`http://localhost:5000/api/budgets/${budget._id}`);
    fetchBudgets();
  };

  // Dummy current progress — later you can tie it to actual spending if you track it
  const currentSpent = Math.floor(Math.random() * budget.goalAmount * 0.8);
  const percentage = Math.min((currentSpent / budget.goalAmount) * 100, 100);

  return (
    <div style={styles.card}>
      <div style={styles.info}>
        <h3>{budget.category}</h3>
        <p>
          Goal: ₹{budget.goalAmount} ({budget.period})
        </p>
        <p style={{ color: "#666", fontSize: "14px" }}>
          Spent: ₹{currentSpent} / ₹{budget.goalAmount}
        </p>
        <button style={styles.deleteBtn} onClick={handleDelete}>
          ✖ Delete
        </button>
      </div>

      <div style={styles.progress}>
        <CircularProgressbar
          value={percentage}
          text={`${Math.round(percentage)}%`}
          styles={buildStyles({
            textSize: "14px",
            pathColor: percentage > 80 ? "#ef4444" : "#3b82f6",
            textColor: "#333",
            trailColor: "#d1d5db",
          })}
        />
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "15px",
    marginBottom: "12px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  info: {
    flex: "1",
  },
  progress: {
    width: "70px",
    height: "70px",
  },
  deleteBtn: {
    marginTop: "8px",
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
