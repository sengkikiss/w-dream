const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>FreelancerHub</h3>
            <p>Connecting talent with opportunity</p>
          </div>
          
          <div className="footer-section">
            <h4>For Clients</h4>
            <ul>
              <li><a href="#">Post a Job</a></li>
              <li><a href="#">Browse Freelancers</a></li>
              <li><a href="#">How It Works</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>For Freelancers</h4>
            <ul>
              <li><a href="#">Find Work</a></li>
              <li><a href="#">Build Portfolio</a></li>
              <li><a href="#">Resources</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 FreelancerHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer