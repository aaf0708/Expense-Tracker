import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/authContext';
import './MainPage.css';
import LoginForm from '../components/LoginForm';
import SignUpForm from '../components/SignUpForm';

export default function MainPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const handleAuthSuccess = (username) => {
    login({ username, profilePic: '' });
    navigate('/home');
  };

  const openLogin = () => { setIsLogin(true); setModalOpen(true); };
  const openSignUp = () => { setIsLogin(false); setModalOpen(true); };

  return (
    <div className="mainpage minimal">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo" style={{ color: '#5982c4' }}>Expense Tracker</div>
        <div className="nav-links">
          <span>About</span>
          <span>Learn</span>
          <button className="sign-btn" onClick={openLogin}>Sign In</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Rule Your Wallet.</h1>
          <p>Track expenses, plan budgets, and reach your financial goals effortlessly.</p>
          <button className="cta-button" onClick={openSignUp}>Get Started</button>
        </div>
        <div className="hero-blobs">
          <div className="blob blob1"></div>
          <div className="blob blob2"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="feature-card">
          <h3>Track Expenses</h3>
          <p>Quickly log and categorize your spending to see where your money goes.</p>
        </div>
        <div className="feature-card">
          <h3>Set Budgets</h3>
          <p>Create monthly budgets and get gentle reminders to stay on track.</p>
        </div>
        <div className="feature-card">
          <h3>Insights & Reports</h3>
          <p>Visualize your finances with clean charts and insightful analytics.</p>
        </div>
      </section>

      <footer className="footer">
  <div className="footer-copy">
    &copy; {new Date().getFullYear()} Expense Tracker. All rights reserved.
  </div>
  <div className="footer-love">
    Built with <span style={{color: '#e74c3c'}}>❤️</span> for productivity
  </div>
</footer>


      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {isLogin ? (
              <LoginForm
                onSwitchToSignUp={() => setIsLogin(false)}
                onLoginSuccess={handleAuthSuccess}
              />
            ) : (
              <SignUpForm
                onSwitchToLogin={() => setIsLogin(true)}
                onSignUpSuccess={handleAuthSuccess}
              />
            )}
            <button className="modal-close" onClick={() => setModalOpen(false)}>×</button>
          </div>
        </div>
      )}
    </div>
  );
}
