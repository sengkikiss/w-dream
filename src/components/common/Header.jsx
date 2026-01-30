import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Header = () => {
  const { user, logout } = useAuth();

  const displayName = user?.profile?.firstName || user?.email || "User";
  const userRole = user?.role || "";

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <h1>💼 W-Dream</h1>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            Home
          </Link>
          {user && (
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
          )}
          {user && (
            <Link to="/profile" className="nav-link">
              Profile
            </Link>
          )}
        </nav>
        <div className="user-menu">
          {user ? (
            <>
              <span className="user-name">{displayName}</span>
              {userRole && <span className="user-role">{userRole}</span>}
              <button className="btn-logout" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
