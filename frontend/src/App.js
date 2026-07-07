import React, { useState, useEffect } from 'react';
import Homepage from './components/homepage';
import Login from './components/login';
import UserProfile from './components/UserProfile';
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Check URL parameters on load
    const urlParams = new URLSearchParams(window.location.search);
    const page = urlParams.get('page');
    
    if (page === 'profile') {
      setCurrentPage('profile');
    }
  }, []);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Homepage onNavigate={setCurrentPage} />;
      case 'login':
        return <Login onNavigate={setCurrentPage} setUserId={setUserId} />;
      case 'profile':
        return <UserProfile onNavigate={setCurrentPage} userId={userId} />;
      default:
        return <Homepage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;