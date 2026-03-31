/**
 * Unified Login Page - Simple login without dropdown selection
 */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { scrollToTop } from '../utils/scrollUtils';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  // Determine login type based on current path
  const pathname = location.pathname;
  const isEmployerLogin = pathname === '/employer-login';
  const userType = isEmployerLogin ? 'employer' : 'user';

  // Dev credentials (displayed for easy access)
  const DEV_CREDENTIALS = {
    employer: {
      username: 'employer',
      password: 'employer123',
      email: 'employer@bookbee.com',
    },
    user: {
      username: 'user',
      password: 'user123',
      email: 'user@bookbee.com',
    }
  };

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || (userType === 'employer' ? '/employer-dashboard' : '/user-dashboard');
      navigate(from, { replace: true });
      scrollToTop();
    }
  }, [isAuthenticated, navigate, location, userType]);

  // Auto-fill function (one-click)
  const handleAutoFill = () => {
    const credentials = DEV_CREDENTIALS[userType];
    if (credentials) {
      setUsername(credentials.username);
      setPassword(credentials.password);
      setError('');
      setTimeout(() => {
        usernameRef.current?.focus();
      }, 100);
    }
  };

  // Auto-fill with email
  const handleAutoFillEmail = () => {
    const credentials = DEV_CREDENTIALS[userType];
    if (credentials) {
      setUsername(credentials.email);
      setPassword(credentials.password);
      setError('');
      setTimeout(() => {
        usernameRef.current?.focus();
      }, 100);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Check if user is logging in with registered credentials
      if (userType === 'user') {
        const registrations = JSON.parse(localStorage.getItem('userRegistrations') || '[]');
        const userRecord = registrations.find(reg => 
          (reg.email === username.trim() || reg.contactNumber === username.trim()) && 
          reg.password === password
        );
        
        if (userRecord) {
          // Login with user's registered credentials
          const result = login(userRecord.username, password, userType);
          if (result.success) {
            const from = location.state?.from?.pathname || '/user-dashboard';
            navigate(from, { replace: true });
            scrollToTop();
          } else {
            setError(result.error || 'Invalid credentials');
          }
        } else {
          // Fallback to dev credentials
          const result = login(username.trim(), password, userType);
          if (result.success) {
            const from = location.state?.from?.pathname || '/user-dashboard';
            navigate(from, { replace: true });
            scrollToTop();
          } else {
            setError('Invalid email/mobile number or password');
          }
        }
      } else {
        const result = login(username.trim(), password, userType);
        if (result.success) {
          const from = location.state?.from?.pathname || '/employer-dashboard';
          navigate(from, { replace: true });
          scrollToTop();
        } else {
          setError(result.error || 'Invalid credentials');
        }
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
          <h1 className="text-3xl font-bold text-graphite mb-2">
            {isEmployerLogin ? 'Employer Login' : 'User Login'}
          </h1>
          <p className="text-gray-600">
            Sign in to access your {isEmployerLogin ? 'employer' : 'user'} dashboard
          </p>
        </div>

        {/* Dev Credentials Display */}
        <Card className="mb-6 bg-yellow-50 border-yellow-200">
          <div className="text-center">
            <div className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              🚧 DEV MODE - {userType.toUpperCase()}
            </div>
            <p className="text-sm text-gray-700 mb-3 font-medium">Quick Login Credentials:</p>
            <div className="bg-white rounded-lg p-4 mb-3 space-y-2 text-left">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Username:</span>
                <span className="font-mono text-sm font-semibold text-gray-800">
                  {DEV_CREDENTIALS[userType]?.username || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Email:</span>
                <span className="font-mono text-sm font-semibold text-gray-800">
                  {DEV_CREDENTIALS[userType]?.email || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 text-sm">Password:</span>
                <span className="font-mono text-sm font-semibold text-gray-800">
                  {DEV_CREDENTIALS[userType]?.password || 'N/A'}
                </span>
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
                Email or Mobile Number
              </label>
              <input
                id="username"
                ref={usernameRef}
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                placeholder="Enter email or mobile number"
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
              {isLoading ? 'Signing in...' : `Sign In as ${userType.charAt(0).toUpperCase() + userType.slice(1)}`}
            </Button>
          </form>
        </Card>

        {/* Register Link for Users */}
        {!isEmployerLogin && (
          <div className="text-center mt-6">
            <p className="text-gray-600">
              New to WorkHive?{' '}
              <button 
                onClick={() => navigate('/register')}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                Register here
              </button>
            </p>
          </div>
        )}

        {/* Switch Login Type Link */}
        <div className="text-center mt-4">
          <p className="text-gray-600">
            {isEmployerLogin ? 'Are you a user?' : 'Are you an employer?'}{' '}
            <button 
              onClick={() => navigate(isEmployerLogin ? '/login' : '/employer-login')}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              {isEmployerLogin ? 'Login as User' : 'Login as Employer'}
            </button>
          </p>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-gray-500 mt-6">
          This is a development environment. Credentials are displayed for testing purposes.
        </p>
      </div>
    </div>
  );
};

export default Login;
