import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <header className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">GameLink</span>
          <h1>Find your squad. Play together. Win together.</h1>
          <p>
            Discover teammates by game, platform, rank, region, and availability with a sleek dark UI designed for gamers.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" type="button" onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')}>
              {isAuthenticated ? 'Go to dashboard' : 'Get started'}
            </button>
            <button className="btn-secondary" type="button" onClick={() => navigate('/login')}>
              Sign in
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="card-glow">
            <div className="status-card">
              <div className="status-dot status-dot--online" />
              <div>
                <p className="status-label">Live Squad</p>
                <h2>Searching for 2 players</h2>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="features-section">
        <h2>Core features</h2>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Match with teammates</h3>
            <p>Filter players by game, rank, region, platform, and preferred play time.</p>
          </article>
          <article className="feature-card">
            <h3>Secure profiles</h3>
            <p>Build a premium gamer profile with avatar, bio, favorite games, and rank.</p>
          </article>
          <article className="feature-card">
            <h3>Real-time chat</h3>
            <p>Stay connected with squad chat, typing indicators, and future-ready notifications.</p>
          </article>
        </div>
      </section>

      <section className="cta-panel">
        <div>
          <p className="eyebrow">Ready to squad up?</p>
          <h2>Join GameLink and start building your next team.</h2>
          <p>Sign up in seconds and start discovering active players right away.</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/register')}>
          Create account
        </button>
      </section>
    </div>
  );
}

export default LandingPage;
