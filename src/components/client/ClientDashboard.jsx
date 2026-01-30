import { Link } from 'react-router-dom'

const ClientDashboard = () => {
  return (
    <div className="client-dashboard">
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Active Jobs</h3>
            <p className="stat-number">0</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📨</div>
          <div className="stat-content">
            <h3>Total Proposals</h3>
            <p className="stat-number">0</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Hired Freelancers</h3>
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
      </div>

      <div className="dashboard-actions">
        <Link to="/post-job" className="btn-primary">
          <span>➕</span> Post a New Job
        </Link>
        <Link to="/my-jobs" className="btn-secondary">
          <span>📂</span> View My Jobs
        </Link>
        <Link to="/browse-freelancers" className="btn-secondary">
          <span>🔍</span> Browse Freelancers
        </Link>
      </div>

      <div className="dashboard-content">
        <div className="section">
          <h2>Recent Activity</h2>
          <div className="empty-state">
            <p>No recent activity</p>
            <p className="empty-state-subtitle">Start by posting your first job</p>
          </div>
        </div>

        <div className="section">
          <h2>Quick Tips</h2>
          <div className="tips-list">
            <div className="tip">
              <span className="tip-icon">💡</span>
              <p>Write detailed job descriptions to attract the right freelancers</p>
            </div>
            <div className="tip">
              <span className="tip-icon">💡</span>
              <p>Set realistic budgets and timelines for better results</p>
            </div>
            <div className="tip">
              <span className="tip-icon">💡</span>
              <p>Review freelancer profiles and portfolios before hiring</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClientDashboard