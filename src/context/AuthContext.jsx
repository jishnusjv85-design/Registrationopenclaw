/**
 * Auth Context - Manages authentication state for admin users
 */
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem('bWorkHiveAuth');
    if (savedAuth) {
      try {
        const authData = JSON.parse(savedAuth);
        setIsAuthenticated(true);
        setUser(authData.user);
      } catch (error) {
        console.error('Error parsing saved auth:', error);
        localStorage.removeItem('bWorkHiveAuth');
      }
    }
    setLoading(false);
  }, []);

  // Login function
  const login = (username, password, userType = 'employer') => {
    // In dev phase, accept any credentials or use default credentials
    // In production, this would validate against a backend
    let isValid = false;
    let userData = {};

    if (userType === 'employer') {
      isValid = 
        (username === 'employer' && password === 'employer123') ||
        (username === 'employer@workhive.com' && password === 'employer123');
      
      if (isValid) {
        userData = {
          username: username,
          email: username.includes('@') ? username : `${username}@workhive.com`,
          role: 'employer',
        };
      }
    } else if (userType === 'user') {
      // Check if it's a registered user
      const registrations = JSON.parse(localStorage.getItem('userRegistrations') || '[]');
      const userRecord = registrations.find(reg => reg.username === username);
      
      if (userRecord) {
        isValid = true;
        userData = {
          username: userRecord.username,
          email: userRecord.email,
          role: 'user',
          registrationNumber: userRecord.registrationNumber,
          name: userRecord.name,
          contactNumber: userRecord.contactNumber,
          ...userRecord
        };
      } else {
        // Fallback to dev credentials
        isValid = 
          (username === 'user' && password === 'user123') ||
          (username === 'user@workhive.com' && password === 'user123');
        
        if (isValid) {
          userData = {
            username: username,
            email: username.includes('@') ? username : `${username}@workhive.com`,
            role: 'user',
          };
        }
      }
    }

    if (isValid) {
      setIsAuthenticated(true);
      setUser(userData);
      localStorage.setItem('bWorkHiveAuth', JSON.stringify({ user: userData }));
      return { success: true };
    } else {
      return { success: false, error: 'Invalid username or password' };
    }
  };

  // Logout function
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('bWorkHiveAuth');
  };

  const value = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
