// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import AddExpense from './pages/AddExpense';
import AddIncome from "./pages/AddIncome";
import BudgetGoals from "./pages/BudgetGoals";
import Achievements from "./pages/Achievements";  


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/add-income" element={<AddIncome />} />
        <Route path="/budget-goals" element={<BudgetGoals />} />
        <Route path="/Achievements" element={<Achievements />} />

      </Routes>
    </Router>
  );
}

export default App;
