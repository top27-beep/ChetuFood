
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import LandingPage from './views/LandingPage';
import CustomerApp from './views/CustomerApp';
import BusinessDashboard from './views/BusinessDashboard';
import ArchitecturePanel from './views/ArchitecturePanel';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  return (
    <HashRouter>
      <div className="min-h-screen bg-[#e0e0e0] flex flex-col">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/customer/*" element={<CustomerApp />} />
          <Route path="/business/*" element={<BusinessDashboard />} />
          <Route path="/architecture" element={<ArchitecturePanel />} />
        </Routes>
        
        {/* Navigation Floating Bar (Only for specific views) */}
        <NavigationOverlay />
      </div>
    </HashRouter>
  );
};

const NavigationOverlay: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === '/') return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-16 bg-[#e0e0e0] neu-flat rounded-full flex items-center justify-around px-6 z-50">
      <button onClick={() => navigate('/customer')} className="neu-button p-3 rounded-full text-cyan-600">
        <i className="fas fa-utensils"></i>
      </button>
      <button onClick={() => navigate('/business')} className="neu-button p-3 rounded-full text-orange-500">
        <i className="fas fa-store"></i>
      </button>
      <button onClick={() => navigate('/architecture')} className="neu-button p-3 rounded-full text-gray-600">
        <i className="fas fa-project-diagram"></i>
      </button>
      <button onClick={() => navigate('/')} className="neu-button p-3 rounded-full text-red-500">
        <i className="fas fa-home"></i>
      </button>
    </div>
  );
};

export default App;
