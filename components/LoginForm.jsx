import { useState } from "react";
import "./login.css";

export default function LoginForm({ onSwitchToSignUp, onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Call your login API here
    console.log("Login:", username, password);
    onLoginSuccess(username); // notify MainPage
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
      <div className="switch-link" onClick={onSwitchToSignUp}>
        Don't have an account? Sign up
      </div>
    </div>
  );
}
