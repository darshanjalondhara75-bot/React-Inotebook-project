import React, { useState, useEffect } from 'react';
import authContext from './authContext';

const AuthState = (props) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    const token = localStorage.getItem('token');
    console.log('🔐 AuthState: Checking auth status...', { 
      hasToken: !!token,
      tokenPreview: token ? token.substring(0, 20) + '...' : 'null'
    });
    
    if (token) {
      setIsAuthenticated(true);
      setUser({ id: 'user', name: 'Authenticated User' }); // Basic user info
      console.log('✅ AuthState: User is authenticated');
    } else {
      setIsAuthenticated(false);
      setUser(null);
      console.log('❌ AuthState: User is not authenticated');
    }
    setLoading(false);
  };

  const login = (token, userData) => {
    console.log('🔑 AuthState: Login called with token:', token.substring(0, 20) + '...');
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
    setUser(userData || { id: 'user', name: 'Authenticated User' });
    console.log('✅ AuthState: Login successful, auth state updated');
  };

  const logout = () => {
    console.log('🚪 AuthState: Logout called');
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
    console.log('✅ AuthState: Logout successful, auth state updated');
  };

  const authValue = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
    checkAuthStatus
  };

  return (
    <authContext.Provider value={authValue}>
      {props.children}
    </authContext.Provider>
  );
};

export { AuthState };
export default authContext;