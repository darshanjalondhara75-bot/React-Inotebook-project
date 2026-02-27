import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { About } from "./components/About";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

import { ThemeProvider } from "./context/theme/ThemeContext";
import { AuthState } from "./context/auth/AuthState";

import "./App.css";
import { Alert } from "./components/Alert";

function App() {
  return (
    <ThemeProvider>
      <AuthState>
        <div>
          <Router>
            <Navbar />
            <Alert />
            <div className="container">
              <Routes>
                <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>

            </div>
          </Router>
        </div>
      </AuthState>
    </ThemeProvider>
  );
}

export default App;
