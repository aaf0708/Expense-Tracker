const Income = require('../models/income');

exports.getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find().sort({ createdAt: -1 });
    res.json(incomes);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.addIncome = async (req, res) => {
  try {
    const { title, amount, period, description } = req.body;
    const income = new Income({ title, amount, period, description });
    await income.save();
    res.json(income);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.deleteIncome = async (req, res) => {
  try {
    await Income.findByIdAndDelete(req.params.id);
    res.json({ message: 'Income deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};
