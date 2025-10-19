const express = require("express");
const router = express.Router();
const { getAchievements, addOrUpdateAchievement } = require("../controllers/achievementController");

router.get("/", getAchievements);
router.post("/", addOrUpdateAchievement);

module.exports = router;
