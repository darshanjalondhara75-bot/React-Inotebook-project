import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import alertContext from '../context/alert/alertContext'

const Signup = () => {
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "", confirmPassword: "" })
  const navigate = useNavigate()
  const { showAlert } = useContext(alertContext)

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('🔍 Signup attempt started');
    const { name, email, password, confirmPassword } = credentials;
    if (password !== confirmPassword) {
      console.log('❌ Password mismatch');
      showAlert("Passwords do not match", "danger");
      return;
    }

    // Save user details to localStorage
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    if (existingUsers.some(user => user.email === email)) {
      console.log('❌ User already exists');
      showAlert("User with this email already exists", "danger");
      return;
    }
    const newUser = { name, email, password };
    existingUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
    console.log('✅ User registered successfully');

    showAlert("Account created successfully. Please sign in.", "success");
    navigate("/login");
  }

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
      <div className="card border-0 shadow-xl overflow-hidden animate-slide-bounce w-100" style={{ maxWidth: '500px', borderRadius: '28px', background: 'var(--card-bg)' }}>
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-5">
            <div className="d-inline-flex align-items-center justify-content-center mb-3 bg-primary rounded-circle shadow-lg"
              style={{ width: '64px', height: '64px', backgroundColor: 'var(--primary) !important' }}>
              <i className="fa-solid fa-user-plus text-white fa-lg"></i>
            </div>
            <h2 className="fw-bold mb-1" style={{ letterSpacing: '-1px' }}>Create Account</h2>
            <p className="text-muted small">Join iNotebook and keep your thoughts secure</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-floating mb-3">
              <input
                type="text"
                id="name"
                name="name"
                value={credentials.name}
                onChange={onChange}
                className="form-control border-0 shadow-none"
                placeholder="Your Name"
                style={{ borderRadius: '14px' }}
                required
              />
              <label htmlFor="name"><i className="fa-regular fa-user me-2 opacity-50"></i>Full Name</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                id="email"
                name="email"
                value={credentials.email}
                onChange={onChange}
                className="form-control border-0 shadow-none"
                placeholder="name@example.com"
                style={{ borderRadius: '14px' }}
                required
              />
              <label htmlFor="email"><i className="fa-regular fa-envelope me-2 opacity-50"></i>Email Address</label>
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <div className="form-floating mb-3">
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={credentials.password}
                    onChange={onChange}
                    className="form-control border-0 shadow-none"
                    placeholder="Password"
                    style={{ borderRadius: '14px' }}
                    required
                  />
                  <label htmlFor="password"><i className="fa-solid fa-key me-2 opacity-50"></i>Password</label>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating mb-4">
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={credentials.confirmPassword}
                    onChange={onChange}
                    className="form-control border-0 shadow-none"
                    placeholder="Confirm Password"
                    style={{ borderRadius: '14px' }}
                    required
                  />
                  <label htmlFor="confirmPassword"><i className="fa-solid fa-shield-check me-2 opacity-50"></i>Confirm</label>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-3 fw-bold shadow-lg" style={{ borderRadius: '16px', letterSpacing: '0.5px' }}>
              <i className="fa-solid fa-user-check me-2"></i>Create Account
            </button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-muted small mb-0">Already have an account?</p>
            <button
              className="btn btn-link text-decoration-none fw-bold p-0"
              style={{ color: 'var(--primary-light)', fontSize: '0.9rem' }}
              onClick={() => navigate("/login")}
            >
              Sign in instead
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
