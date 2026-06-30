import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <NavLink to="/" className="navbar__logo">
          GameLink
        </NavLink>
      </div>

      <div className="navbar__links">
        <NavLink to="/lfg" className="navbar__link">
          LFG
        </NavLink>

        {!isAuthenticated ? (
          <>
            <NavLink to="/login" className="navbar__link">
              Login
            </NavLink>
            <NavLink to="/register" className="navbar__link navbar__link--cta">
              Register
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard" className="navbar__link">
              Dashboard
            </NavLink>
            <NavLink to="/profile" className="navbar__link">
              Profile
            </NavLink>
            <span className="navbar__user">{user?.username}</span>
            <button type="button" className="navbar__logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
