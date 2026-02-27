import React, { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import authContext from "../context/auth/authContext";
import alertContext from "../context/alert/alertContext";

export const About = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(authContext);
  const { showAlert } = useContext(alertContext);

  const handleViewNotes = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      console.log('✅ About: User authenticated, navigating to notes');
      navigate("/");
    } else {
      console.log('❌ About: User not authenticated, showing alert and navigating to signup');
      showAlert("Join iNotebook Today! 📓 Please sign in or create an account to view and manage your notes.", "info");
      navigate("/signup");
    }
  };

  return (
    <div className="container mt-5 pt-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          {/* Header Section */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              About iNotebook
            </h1>
            <p className="lead" style={{ color: 'var(--text-secondary)' }}>
              Your personal digital notebook for organizing thoughts, ideas, and important notes
            </p>
          </div>

          {/* Features Section */}
          <div className="row mb-5">
            <div className="col-12 mb-4">
              <h2 className="h3 mb-4" style={{ color: 'var(--text-primary)' }}>
                🌟 Key Features
              </h2>
            </div>

            <div className="col-md-6 mb-4">
              <div className="card h-100" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                <div className="card-body">
                  <h5 className="card-title" style={{ color: 'var(--text-primary)' }}>
                    ✍️ Easy Note Taking
                  </h5>
                  <p className="card-text" style={{ color: 'var(--text-secondary)' }}>
                    Create, edit, and organize your notes with our intuitive interface.
                    Add tags and categories to keep your thoughts organized.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="card h-100" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                <div className="card-body">
                  <h5 className="card-title" style={{ color: 'var(--text-primary)' }}>
                    🔐 Secure & Private
                  </h5>
                  <p className="card-text" style={{ color: 'var(--text-secondary)' }}>
                    Your notes are protected with secure authentication.
                    Only you can access your personal notebook.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="card h-100" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                <div className="card-body">
                  <h5 className="card-title" style={{ color: 'var(--text-primary)' }}>
                    🎨 Beautiful Themes
                  </h5>
                  <p className="card-text" style={{ color: 'var(--text-secondary)' }}>
                    Choose from multiple themes to personalize your note-taking experience.
                    Switch between light and dark modes effortlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="card h-100" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                <div className="card-body">
                  <h5 className="card-title" style={{ color: 'var(--text-primary)' }}>
                    📱 Responsive Design
                  </h5>
                  <p className="card-text" style={{ color: 'var(--text-secondary)' }}>
                    Access your notes from any device.
                    Our responsive design ensures a great experience on desktop, tablet, and mobile.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How It Works Section */}
          <div className="mb-5">
            <h2 className="h3 mb-4" style={{ color: 'var(--text-primary)' }}>
              🚀 How It Works
            </h2>
            <div className="row">
              <div className="col-md-4 mb-3">
                <div className="text-center">
                  <div className="mb-3">
                    <span className="badge bg-primary rounded-circle" style={{ fontSize: '1.5rem', width: '3rem', height: '3rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      1
                    </span>
                  </div>
                  <h5 style={{ color: 'var(--text-primary)' }}>Sign Up</h5>
                  <p style={{ color: 'var(--text-secondary)' }}>Create your free account to get started</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="text-center">
                  <div className="mb-3">
                    <span className="badge bg-primary rounded-circle" style={{ fontSize: '1.5rem', width: '3rem', height: '3rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      2
                    </span>
                  </div>
                  <h5 style={{ color: 'var(--text-primary)' }}>Create Notes</h5>
                  <p style={{ color: 'var(--text-secondary)' }}>Start adding your thoughts, ideas, and important information</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="text-center">
                  <div className="mb-3">
                    <span className="badge bg-primary rounded-circle" style={{ fontSize: '1.5rem', width: '3rem', height: '3rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      3
                    </span>
                  </div>
                  <h5 style={{ color: 'var(--text-primary)' }}>Stay Organized</h5>
                  <p style={{ color: 'var(--text-secondary)' }}>Edit, delete, and manage your notes effortlessly</p>
                </div>
              </div>
            </div>
          </div>

          {/* Technology Section */}
          <div className="mb-5">
            <h2 className="h3 mb-4" style={{ color: 'var(--text-primary)' }}>
              🛠️ Built With Modern Technology
            </h2>
            <div className="row">
              <div className="col-md-6 mb-3">
                <h5 style={{ color: 'var(--text-primary)' }}>Frontend</h5>
                <ul style={{ color: 'var(--text-secondary)' }}>
                  <li>React.js - Modern UI framework</li>
                  <li>React Router - Client-side routing</li>
                  <li>Bootstrap - Responsive design</li>
                  <li>Context API - State management</li>
                </ul>
              </div>
              <div className="col-md-6 mb-3">
                <h5 style={{ color: 'var(--text-primary)' }}>Storage</h5>
                <ul style={{ color: 'var(--text-secondary)' }}>
                  <li>Local Storage API - 100% Client-side</li>
                  <li>No servers required</li>
                  <li>Privacy-first architecture</li>
                  <li>Instant loading capabilities</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="card" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              <div className="card-body py-4">
                <h4 className="mb-3" style={{ color: 'var(--text-primary)' }}>
                  Ready to start organizing your thoughts?
                </h4>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  Join thousands of users who trust iNotebook for their daily note-taking needs.
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link to="/signup" className="btn btn-primary px-4">
                    Get Started Free
                  </Link>
                  <button onClick={handleViewNotes} className="btn btn-outline-primary px-4">
                    View Notes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

