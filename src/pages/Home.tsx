import { LudoGame } from '../components/game/LudoGame';
import '../styles/ludo.css';

export const Home = () => {
  return (
    <div className="home-page">
      <header className="home-header">
        <div className="logo-section">
          <h1>🩺 Loop Health</h1>
          <p className="tagline">Connecting Healthcare Through Technology</p>
        </div>
        
        <nav className="main-nav">
          <div className="nav-links">
            <a href="#" className="nav-link">Dashboard</a>
            <a href="#" className="nav-link">Patients</a>
            <a href="#" className="nav-link">Analytics</a>
            <a href="#" className="nav-link">Settings</a>
          </div>
        </nav>
      </header>

      <main className="home-content">
        <div className="welcome-section">
          <h2>Welcome to Loop Health Platform</h2>
          <p>
            Take a break and enjoy a game of Ludo while staying connected to your healthcare management platform. 
            This interactive game promotes mental wellness and provides a fun way to engage with colleagues.
          </p>
        </div>

        <div className="game-section">
          <LudoGame />
        </div>

        <div className="features-section">
          <h3>Platform Features</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h4>Analytics Dashboard</h4>
              <p>Comprehensive health analytics and reporting tools for better patient outcomes.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h4>HIPAA Compliant</h4>
              <p>Enterprise-grade security ensuring patient data privacy and compliance.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h4>Team Collaboration</h4>
              <p>Seamless collaboration tools for healthcare teams and patient care coordination.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h4>Mobile Ready</h4>
              <p>Access your healthcare management tools anywhere with our responsive design.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="home-footer">
        <div className="footer-content">
          <p>&copy; 2026 Loop Health. All rights reserved. | Healthcare Technology Solutions</p>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};