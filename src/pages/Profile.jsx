import { useAuth } from '../hooks/useAuth'

const Profile = () => {
  const { user } = useAuth()

  if (!user) return <div className="loading">Loading...</div>

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1>My Profile</h1>
        
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.profile?.firstName?.charAt(0)}{user.profile?.lastName?.charAt(0)}
            </div>
            <div className="profile-info">
              <h2>{user.profile?.firstName} {user.profile?.lastName}</h2>
              <p className="profile-email">{user.email}</p>
              <span className={`role-badge ${user.role}`}>
                {user.role === 'client' ? '👔 Client' : '💼 Freelancer'}
              </span>
            </div>
          </div>

          <div className="profile-details">
            <div className="detail-row">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{user.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Name:</span>
              <span className="detail-value">
                {user.profile?.firstName} {user.profile?.lastName}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Account Type:</span>
              <span className="detail-value">{user.role}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Member Since:</span>
              <span className="detail-value">
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <button className="btn-primary">Edit Profile</button>
        </div>
      </div>
    </div>
  )
}

export default Profile