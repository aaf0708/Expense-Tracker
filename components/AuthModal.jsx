import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/authContext";
import "./AuthModal.css";

export default function AuthModal({ close }) {
  const { setUser } = useContext(AuthContext);
  const [isLogin, setIsLogin] = useState(false); // false = Sign Up
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const payload = isLogin
        ? { username, password }
        : { username, password, profilePic };

      const res = await axios.post(url, payload);

      // Update AuthContext
      setUser(res.data.user);

      // Close modal
      close();

      // Reset fields
      setUsername("");
      setPassword("");
      setProfilePic("");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-modal-backdrop" onClick={close}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {!isLogin && (
            <input
              type="text"
              placeholder="Profile Pic URL (optional)"
              value={profilePic}
              onChange={(e) => setProfilePic(e.target.value)}
            />
          )}
          <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
        </form>
        <p>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="toggle-link"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
        <button className="close-btn" onClick={close}>
          ✖
        </button>
      </div>
    </div>
  );
}
