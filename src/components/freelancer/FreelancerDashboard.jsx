import { Link } from 'react-router-dom'

const FreelancerDashboard = () => {
  return (
    <div className="freelancer-dashboard">
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📨</div>
          <div className="stat-content">
            <h3>Active Proposals</h3>
            <p className="stat-number">0</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Jobs Applied</h3>
            <p className="stat-number">0</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed Projects</h3>
            <p className="stat-number">0</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Earnings</h3>
            <p className="stat-number">$0</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/browse-jobs" className="btn-primary">
          <span>🔍</span> Browse Jobs
        </Link>
        <Link to="/my-proposals" className="btn-secondary">
          <span>📨</span> My Proposals
        </Link>
        <Link to="/my-portfolio" className="btn-secondary">
          <span>💼</span> My Portfolio
        </Link>
      </div>

      <div className="dashboard-content">
        <div className="section">
          <h2>Recommended Jobs</h2>
          <div className="empty-state">
            <p>No jobs available yet</p>
            <p className="empty-state-subtitle">Check back soon for new opportunities</p>
          </div>
        </div>

        <div className="section">
          <h2>Quick Tips</h2>
          <div className="tips-list">
            <div className="tip">
              <span className="tip-icon">💡</span>
              <p>Complete your profile to increase your chances of getting hired</p>
            </div>
            <div className="tip">
              <span className="tip-icon">💡</span>
              <p>Write personalized proposals that highlight your relevant experience</p>
            </div>
            <div className="tip">
              <span className="tip-icon">💡</span>
              <p>Update your portfolio regularly with your best work</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FreelancerDashboard