import { useState } from "react";
import "./login.css";

export default function SignUpForm({ onSwitchToLogin, onSignUpSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    // Call your signup API here
    console.log("Sign Up:", username, password);
    onSignUpSuccess(username); // notify MainPage
  };

  return (
    <div className="form-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSignUp}>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Sign Up</button>
      </form>
      <div className="switch-link" onClick={onSwitchToLogin}>
        Already have an account? Log in here
      </div>
    </div>
  );
}
