const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const expenseRoutes = require('./routes/expenseRoutes');
const incomeRoutes = require('./routes/incomeRoutes'); // Now this exists!
const budgetRoutes = require('./routes/budgetRoutes');
const achievementRoutes = require("./routes/achievementRoutes");


const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/expenses', expenseRoutes);
app.use('/api/incomes', incomeRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/achievements", achievementRoutes);


app.get('/', (req, res) => res.send('Expense Tracker API is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
