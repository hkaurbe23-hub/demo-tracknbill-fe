import React, { useEffect, useState, useCallback } from 'react';
import LoginPage from './pages/LoginPage';
import VendorsPage from './pages/VendorsPage';
import DashboardPage from './pages/DashboardPage';
import OrdersPage from './pages/OrdersPage';
import SuccessPage from './pages/SuccessPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import HomePage from './pages/HomePage';   // ← added
import { LoaderIcon } from './components/Icons';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';

function App() {
  const [route, setRoute] = useState(window.location.pathname);
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const navigate = (path, replace = false) => {
    if (replace) {
      window.history.replaceState({}, '', path);
    } else {
      window.history.pushState({}, '', path);
    }
    setRoute(path);
  };

  const checkAuthStatus = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || data);

        // If user is logged in and somehow on /success, send to dashboard
        if (window.location.pathname === '/success') {
          navigate('/dashboard', true);
        }
      } else {
        setUser(null);

        // PUBLIC ROUTES THAT DO NOT REQUIRE LOGIN
        if (
          window.location.pathname !== '/' && // allow homepage as public
          window.location.pathname !== '/signin' &&
          window.location.pathname !== '/success' &&
          window.location.pathname !== '/privacy'
        ) {
          navigate('/signin', true);
        }
      }
    } catch (e) {
      setUser(null);

      if (
        window.location.pathname !== '/' &&
        window.location.pathname !== '/signin' &&
        window.location.pathname !== '/success' &&
        window.location.pathname !== '/privacy'
      ) {
        navigate('/signin', true);
      }
    } finally {
      setIsCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    navigate('/dashboard', true);
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (e) {}
    setUser(null);
    navigate('/signin');
  };

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <LoaderIcon className="h-12 w-12 text-blue-600 mx-auto animate-spin" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // -------------------------------
  // ROUTER LOGIC — with signin guard
  // -------------------------------
  const renderContent = () => {
    // PUBLIC LANDING PAGE
    if (route === '/') return <HomePage navigate={navigate} />;

    // 🚫 If already logged in, /signin should never show login UI
    if (route === '/signin') {
      if (user) {
        // redirect logged-in users away from signin
        navigate('/dashboard', true);
        return null; // render nothing while redirecting
      }
      return (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          navigate={navigate}
        />
      );
    }

    if (route === '/success') {
      return <SuccessPage navigate={navigate} />;
    }

    if (route === '/privacy') {
      return (
        <PrivacyPolicyPage
          user={user}
          onLogout={handleLogout}
          navigate={navigate}
        />
      );
    }

    // All routes below here REQUIRE auth
    if (!user) {
      navigate('/signin', true);
      return null;
    }

    if (route === '/vendors') {
      return (
        <VendorsPage
          user={user}
          onLogout={handleLogout}
          navigate={navigate}
        />
      );
    }

    if (route === '/orders') {
      return (
        <OrdersPage
          user={user}
          onLogout={handleLogout}
          navigate={navigate}
        />
      );
    }

    // Default authenticated route
    return (
      <DashboardPage
        user={user}
        onLogout={handleLogout}
        navigate={navigate}
      />
    );
  };

  return renderContent();
}

export default App;
