import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1>Welcome to W-Dream</h1>
          <p>Connect Clients with Talented Freelancers</p>
          {!user ? (
            <div className="hero-buttons">
              <Link to="/register" className="btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn-secondary">
                Sign In
              </Link>
            </div>
          ) : (
            <Link to="/dashboard" className="btn-primary">
              Go to Dashboard
            </Link>
          )}
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Our Platform?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>For Clients</h3>
            <p>Post jobs and hire skilled freelancers from around the world</p>
            <ul>
              <li>Access to top talent</li>
              <li>Easy project management</li>
              <li>Secure payments</li>
            </ul>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💼</div>
            <h3>For Freelancers</h3>
            <p>Find projects that match your skills and grow your career</p>
            <ul>
              <li>Browse quality projects</li>
              <li>Build your portfolio</li>
              <li>Get paid securely</li>
            </ul>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Reliable</h3>
            <p>Safe and reliable payment system with dispute resolution</p>
            <ul>
              <li>Escrow protection</li>
              <li>24/7 support</li>
              <li>Verified users</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Sign Up</h3>
            <p>Create your account as a client or freelancer</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Post or Browse</h3>
            <p>Clients post jobs, freelancers browse opportunities</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Connect</h3>
            <p>Match, collaborate, and complete projects together</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Get Paid</h3>
            <p>Secure payment upon project completion</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of clients and freelancers today</p>
        <Link to="/register" className="btn-primary btn-lg">
          Create Your Account
        </Link>
      </section>
    </div>
  );
};

export default Home;
