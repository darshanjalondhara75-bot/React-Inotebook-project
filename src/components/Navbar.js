import React, { useEffect, useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ThemeSelector from './ThemeSelector'
import authContext from '../context/auth/authContext'

export const Navbar = () => {
  let location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useContext(authContext);

  const handleLogout = (e) => {
    e.preventDefault();
    console.log('🚪 Logout clicked');
    logout();
    navigate('/login');
  }

  useEffect(() => {
    console.log('📍 Navbar location changed:', location.pathname);
    console.log('🔐 Navbar auth state:', {
      isAuthenticated,
      user,
      path: location.pathname
    });
  }, [location, isAuthenticated, user]);

  // Check authentication status on component mount
  useEffect(() => {
    console.log('🏠 Navbar mounted, auth state:', {
      isAuthenticated,
      user
    });
  }, [isAuthenticated, user]);

  return (
    <div>

      <nav className="navbar navbar-expand-lg fixed-top px-lg-4" style={{ backgroundColor: 'var(--navbar-bg)', color: 'var(--navbar-text)' }}>
        <div className="container-fluid">
          <span className="navbar-brand fw-bold" style={{ color: 'var(--navbar-text)', fontSize: '1.5rem', letterSpacing: '-0.5px', cursor: 'default' }}>
            i<span style={{ color: 'var(--secondary)' }}>Notebook</span>
          </span>
          <div className="d-flex align-items-center gap-2">
            <ThemeSelector />
            <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
            </button>
          </div>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
              <li className="nav-item">
                <Link className={`nav-link px-3 ${location.pathname === "/" || location.pathname === "/home" ? "active fw-bold" : ""}`} to="/home" style={{ color: 'var(--navbar-text)', opacity: location.pathname === "/" || location.pathname === "/home" ? 1 : 0.7, transition: 'all var(--transition-speed)' }}>Home</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link px-3 ${location.pathname === "/about" ? "active fw-bold" : ""}`} to="/about" style={{ color: 'var(--navbar-text)', opacity: location.pathname === "/about" ? 1 : 0.7, transition: 'all var(--transition-speed)' }}>About</Link>
              </li>
            </ul>
            <div className="d-flex flex-wrap align-items-center gap-2 mt-3 mt-lg-0 justify-content-lg-start">
              <div className="d-flex gap-2 ms-auto ms-lg-0">
                {!isAuthenticated ? (
                  <>
                    <Link className="btn btn-outline-light px-3 py-2" role="button" to="/login" style={{ borderRadius: '50px', border: '1px solid var(--navbar-text)', fontSize: '0.9rem' }}>Sign in</Link>
                    <Link className="btn btn-primary px-3 py-2" role="button" to="/signup" style={{ borderRadius: '50px', backgroundColor: 'var(--secondary)', borderColor: 'var(--secondary)', fontSize: '0.9rem' }}>Signup</Link>
                  </>
                ) : (
                  <button className="btn btn-outline-light px-4 py-2" onClick={handleLogout} style={{ borderRadius: '50px', fontSize: '0.9rem' }}>Logout</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
