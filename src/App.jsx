// src/App.jsx
import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AppLayout from './components/layout/AppLayout';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Main Pages
import Dashboard from './pages/Dashboard';
import FlightsManagement from './pages/FlightsManagement';
import PassengerManagement from './pages/PassengerManagement';
import StaffManagement from './pages/StaffManagement';
import TerminalsManagement from './pages/TerminalsManagement';
import TicketBooking from './pages/TicketBooking';
import CheckInBoarding from './pages/CheckInBoarding';
import FlightSchedule from './pages/FlightSchedule';
import Settings from './pages/Settings';

const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && (currentPage === 'login' || currentPage === 'register')) {
      setCurrentPage('dashboard');
    } else if (!isAuthenticated && currentPage !== 'login' && currentPage !== 'register') {
      setCurrentPage('login');
    }
  }, [isAuthenticated, currentPage]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'register':
        return <Register onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard />;
      case 'flights':
        return <FlightsManagement />;
      case 'passengers':
        return <PassengerManagement />;
      case 'staff':
        return <StaffManagement />;
      case 'terminals':
        return <TerminalsManagement />;
      case 'booking':
        return <TicketBooking />;
      case 'checkin':
        return <CheckInBoarding />;
      case 'schedule':
        return <FlightSchedule />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  // Show auth pages without layout
  if (currentPage === 'login' || currentPage === 'register') {
    return renderPage();
  }

  // Show app pages with layout
  return (
    <AppLayout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderPage()}
    </AppLayout>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;