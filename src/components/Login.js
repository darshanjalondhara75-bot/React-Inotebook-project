import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import alertContext from '../context/alert/alertContext'
import authContext from '../context/auth/authContext'

const Login = () => {
    const [credentials, setCredentials] = useState({ email: "", password: "" })
    const navigate = useNavigate()
    const { showAlert } = useContext(alertContext)
    const { login } = useContext(authContext)

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('🔍 Login attempt started');

        // Verify credentials against localStorage
        const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const user = existingUsers.find(u => u.email === credentials.email && u.password === credentials.password);

        if (!user) {
            console.log('❌ Invalid credentials');
            showAlert("Invalid credentials", "danger");
            return;
        }

        // Mock login
        const mockToken = "mock-jwt-token-" + Date.now();
        localStorage.setItem('token', mockToken);
        console.log('✅ Mock Token saved to localStorage:', mockToken);

        // Update authentication context immediately
        login(mockToken, { email: user.email, name: user.name });
        console.log('✅ Auth context updated - navbar should update immediately');

        showAlert("Logged in successfully", "success");
        navigate("/");
    }

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
            <div className="card border-0 shadow-xl overflow-hidden animate-slide-bounce w-100" style={{ maxWidth: '450px', borderRadius: '28px', background: 'var(--card-bg)' }}>
                <div className="card-body p-4 p-md-5">
                    <div className="text-center mb-5">
                        <div className="d-inline-flex align-items-center justify-content-center mb-3 bg-primary rounded-circle shadow-lg"
                            style={{ width: '64px', height: '64px', backgroundColor: 'var(--primary) !important' }}>
                            <i className="fa-solid fa-user-lock text-white fa-lg"></i>
                        </div>
                        <h2 className="fw-bold mb-1" style={{ letterSpacing: '-1px' }}>Welcome Back</h2>
                        <p className="text-muted small">Please enter your credentials to access your notes</p>
                    </div>

                    <form onSubmit={handleSubmit}>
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

                        <div className="form-floating mb-4">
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

                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-3 fw-bold shadow-lg"
                            style={{ borderRadius: '16px', letterSpacing: '0.5px' }}
                        >
                            <i className="fa-solid fa-right-to-bracket me-2"></i>Sign In
                        </button>
                    </form>

                    <div className="mt-5 text-center">
                        <p className="text-muted small mb-0">Don't have an account?</p>
                        <button
                            className="btn btn-link text-decoration-none fw-bold p-0"
                            style={{ color: 'var(--primary-light)', fontSize: '0.9rem' }}
                            onClick={() => navigate("/signup")}
                        >
                            Create an account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
