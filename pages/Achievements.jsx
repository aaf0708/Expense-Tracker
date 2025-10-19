import { useState, useEffect } from "react";
import axios from "axios";
import "./Achievements.css";

export default function Achievements() {
  const [achievements, setAchievements] = useState([]);

  const fetchAchievements = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/achievements");
      setAchievements(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAchievements();
  }, []);

  return (
    <div className="achievements-page">
      <h1>🏆 Your Achievements</h1>

      <div className="overall-progress">
        {achievements.length > 0 && (
          <>
            <h3>Overall Progress</h3>
            <progress
              value={achievements.filter(a => a.completed).length}
              max={achievements.length}
            />
            <p>
              {achievements.filter(a => a.completed).length} / {achievements.length} completed
            </p>
          </>
        )}
      </div>

      <div className="achievements-grid">
        {achievements.map(a => (
          <div key={a._id} className={`achievement-card ${a.completed ? "completed" : ""}`}>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${Math.min((a.progress / a.target) * 100, 100)}%` }}
              />
            </div>
            <p>{Math.min(a.progress, a.target)} / {a.target}</p>
            {a.completed && <p className="unlocked">✅ Unlocked!</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
