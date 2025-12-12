import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import History from './pages/History';
import Navbar from './components/Navbar';
import { getUser } from './db';

const App: React.FC = () => {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getUser();
    if (user) {
      setIsOnboarded(true);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <BrowserRouter>
      {isOnboarded && <Navbar />}
      <Routes>
        <Route path="/" element={isOnboarded ? <Home /> : <Navigate to="/onboarding" />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/history" element={isOnboarded ? <History /> : <Navigate to="/onboarding" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
