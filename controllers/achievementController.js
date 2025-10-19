const Achievement = require("../models/achievementModel");

// Get all achievements
exports.getAchievements = async (req, res) => {
  try {
    const achievements = await Achievement.find().sort({ createdAt: -1 });
    res.json(achievements);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// Add / Update achievement
exports.addOrUpdateAchievement = async (req, res) => {
  try {
    const { type, title, description, target, progress } = req.body;

    let achievement = await Achievement.findOne({ title });
    if (!achievement) {
      achievement = new Achievement({ type, title, description, target, progress });
    } else {
      achievement.progress = progress;
      achievement.completed = progress >= achievement.target;
      if (achievement.completed && !achievement.dateUnlocked) {
        achievement.dateUnlocked = new Date();
      }
    }

    await achievement.save();
    res.json(achievement);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
