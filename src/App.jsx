import React, { useState } from 'react';
import { OrderProvider } from './context/OrderContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { Orders } from './pages/Orders';
import { Shipments } from './pages/Shipments';
import { Analytics } from './pages/Analytics';
import { SettingsPage } from './pages/Settings';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  
  // Shared state: clicking on an order's detail button in Dashboard moves to Orders Page and displays its Modal
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const toggleMobileSidebar = () => {
    setMobileSidebarOpen(!mobileSidebarOpen);
  };

  const handleSetActiveTab = (tabId) => {
    setActiveTab(tabId);
    setMobileSidebarOpen(false); // Close sidebar on mobile after clicking
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            setActiveTab={handleSetActiveTab} 
            setSelectedOrderId={setSelectedOrderId} 
          />
        );
      case 'orders':
        return (
          <Orders 
            selectedOrderId={selectedOrderId} 
            setSelectedOrderId={setSelectedOrderId} 
          />
        );
      case 'shipments':
        return <Shipments />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard setActiveTab={handleSetActiveTab} setSelectedOrderId={setSelectedOrderId} />;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Shell */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleSetActiveTab} 
        collapsed={sidebarCollapsed} 
        setCollapsed={setSidebarCollapsed} 
      />

      {/* Backdrop for mobile sidebar */}
      {mobileSidebarOpen && (
        <div 
          className="modal-overlay" 
          style={{ zIndex: 98, backgroundColor: 'rgba(0,0,0,0.4)' }}
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Main Content Layout Panel */}
      <div className={`main-panel ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <Navbar 
          activeTab={activeTab} 
          toggleMobileSidebar={toggleMobileSidebar} 
          sidebarCollapsed={sidebarCollapsed} 
        />
        
        <main className="content-area">
          {renderActivePage()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <OrderProvider>
      <AppContent />
    </OrderProvider>
  );
}

export default App;
