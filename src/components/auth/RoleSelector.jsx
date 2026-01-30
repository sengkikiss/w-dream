const RoleSelector = ({ selectedRole, onSelectRole }) => {
  return (
    <div className="role-selector">
      <div 
        className={`role-card ${selectedRole === 'client' ? 'selected' : ''}`}
        onClick={() => onSelectRole('client')}
      >
        <div className="role-icon">👔</div>
        <h3>Hire Freelancers</h3>
        <p>I'm a client, looking for freelancers</p>
        <ul>
          <li>✓ Post jobs</li>
          <li>✓ Browse freelancer profiles</li>
          <li>✓ Manage projects</li>
          <li>✓ Review and hire talent</li>
        </ul>
      </div>

      <div 
        className={`role-card ${selectedRole === 'freelancer' ? 'selected' : ''}`}
        onClick={() => onSelectRole('freelancer')}
      >
        <div className="role-icon">💼</div>
        <h3>Find Work</h3>
        <p>I'm a freelancer, looking for jobs</p>
        <ul>
          <li>✓ Browse job listings</li>
          <li>✓ Submit proposals</li>
          <li>✓ Build your portfolio</li>
          <li>✓ Grow your career</li>
        </ul>
      </div>
    </div>
  )
}

export default RoleSelector