const express = require("express");
const router = express.Router();
const { getBudgets, addBudget, deleteBudget } = require("../controllers/budgetController");

router.get("/", getBudgets);
router.post("/", addBudget);
router.delete("/:id", deleteBudget);

module.exports = router;
