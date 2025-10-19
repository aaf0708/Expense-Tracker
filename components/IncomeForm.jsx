import { useState } from 'react';
import axios from 'axios';

export default function IncomeForm({ fetchIncomes }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [period, setPeriod] = useState('Monthly');
  const [description, setDescription] = useState('');

  // Achievement update function
  const updateIncomeAchievements = async (incomeAmount) => {
    try {
      // First Income Added
      await axios.post('http://localhost:5000/api/achievements', {
        title: 'First Income Added',
        description: 'You added your first income source!',
        type: 'income',
        target: 1,
        progress: 1
      });

      // Example: Total income goal
      await axios.post('http://localhost:5000/api/achievements', {
        title: 'Income Target Achieved',
        description: `Earned ₹${incomeAmount}!`,
        type: 'income',
        target: 10000, // adjust based on your goal logic
        progress: incomeAmount
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    try {
      // Add income
      await axios.post('http://localhost:5000/api/incomes', {
        title,
        amount,
        period,
        description
      });

      // Update achievements
      await updateIncomeAchievements(Number(amount));

      // Refresh list
      fetchIncomes();

      // Clear form
      setTitle('');
      setAmount('');
      setPeriod('Monthly');
      setDescription('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="Title" 
        required 
      />
      <input 
        type="number" 
        value={amount} 
        onChange={e => setAmount(e.target.value)} 
        placeholder="Amount" 
        required 
      />
      <select value={period} onChange={e => setPeriod(e.target.value)}>
        <option value="Daily">Daily</option>
        <option value="Weekly">Weekly</option>
        <option value="Monthly">Monthly</option>
        <option value="Yearly">Yearly</option>
      </select>
      <input 
        value={description} 
        onChange={e => setDescription(e.target.value)} 
        placeholder="Description" 
      />
      <button type="submit">Add Income</button>
    </form>
  );
}
