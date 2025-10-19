import "./HomePage.css";
import { FaWallet, FaMoneyBillWave, FaBullseye, FaTrophy } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      <nav className="navbar">
        <div className="logo">💰 Expense Tracker</div>
        <ul className="nav-links">
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => navigate("/add-expense")}>Add Expense</li>
          <li onClick={() => navigate("/add-income")}>Add Income</li>
          <li onClick={() => navigate("/budget-goals")}>Budget Goals</li>
          <li>About</li>
        </ul>
      </nav>

      <div className="grid-container">
        <div className="grid-item" onClick={() => navigate("/add-expense")}>
          <FaWallet className="grid-icon" />
          Add Expense 💸
        </div>
        <div className="grid-item" onClick={() => navigate("/add-income")}>
          <FaMoneyBillWave className="grid-icon" />
          Add Income 💰
        </div>
        <div className="grid-item" onClick ={() => navigate("/budget-goals")}>
          <FaBullseye className="grid-icon" />
          Budget Goals 🎯
        </div>
        <div className="grid-item" onClick ={() => navigate("/Achievements")}>
          <FaTrophy className="grid-icon" />
          Achievements 🏆
        </div>
      </div>
    </div>
  );
}
