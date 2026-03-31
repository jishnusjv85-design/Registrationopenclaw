/**
 * User Login Page - Regular user authentication
 */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { scrollToTop } from '../utils/scrollUtils';

const UserLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  // Dev credentials (displayed for easy access)
  const DEV_CREDENTIALS = {
    username: 'user',
    password: 'user123',
    email: 'user@bookbee.com',
  };

  // Auto-fill function (one-click)
  const handleAutoFill = () => {
    setUsername(DEV_CREDENTIALS.username);
    setPassword(DEV_CREDENTIALS.password);
    setError('');
    setTimeout(() => {
      usernameRef.current?.focus();
    }, 100);
  };

  // Auto-fill with email
  const handleAutoFillEmail = () => {
    setUsername(DEV_CREDENTIALS.email);
    setPassword(DEV_CREDENTIALS.password);
    setError('');
    setTimeout(() => {
      usernameRef.current?.focus();
    }, 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // In dev phase, accept any credentials or use default user credentials
      const isValid = 
        (username === 'user' && password === 'user123') ||
        (username === 'user@bookbee.com' && password === 'user123');

      if (isValid) {
        // For now, just navigate to home (user login doesn't require admin access)
        // In production, this would set user authentication state
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
        scrollToTop();
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-50 py-12 px-4">
      <div className="w-full max-w-md">
        {/* Logo/Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img 
              src="/logo-icon-only.svg" 
              alt="WorkHive Logo" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-3xl font-bold text-graphite mb-2">User Login</h1>
          <p className="text-gray-600">Sign in to access your account</p>
        </div>

        {/* Dev Credentials Display */}
        <Card className="mb-6 bg-yellow-50 border-yellow-200">
          <div className="text-center">
            <div className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              🚧 DEV MODE
            </div>
            <p className="text-sm text-gray-700 mb-3 font-medium">Quick Login Credentials:</p>
            <div className="bg-white rounded-lg p-4 mb-3 space-y-2 text-left">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Username:</span>
                <span className="font-mono text-sm font-semibold text-gray-800">{DEV_CREDENTIALS.username}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Email:</span>
                <span className="font-mono text-sm font-semibold text-gray-800">{DEV_CREDENTIALS.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Password:</span>
                <span className="font-mono text-sm font-semibold text-gray-800">{DEV_CREDENTIALS.password}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="primary"
                onClick={handleAutoFill}
                className="flex-1 text-sm py-2"
              >
                📋 Fill Username
              </Button>
              <Button
                variant="secondary"
                onClick={handleAutoFillEmail}
                className="flex-1 text-sm py-2"
              >
                📧 Fill Email
              </Button>
            </div>
          </div>
        </Card>

        {/* Login Form */}
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Username or Email
              </label>
              <input
                id="username"
                ref={usernameRef}
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Enter username or email"
                required
                autoComplete="username"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                ref={passwordRef}
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Enter password"
                required
                autoComplete="current-password"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3 text-lg"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </Card>

        {/* Footer Note */}
        <p className="text-center text-xs text-gray-500 mt-6">
          This is a development environment. Credentials are displayed for testing purposes.
        </p>
      </div>
    </div>
  );
};

export default UserLogin;
