import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Truck, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, collapsed, setCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', name: '儀表板總覽', icon: LayoutDashboard },
    { id: 'orders', name: '訂單管理系統', icon: ShoppingBag },
    { id: 'shipments', name: '出貨物流管理', icon: Truck },
    { id: 'analytics', name: '營收統計分析', icon: BarChart3 },
    { id: 'settings', name: '系統設定參數', icon: Settings },
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-logo">
          <Sparkles className="logo-icon animate-pulse-glow" size={24} />
          {!collapsed && <span className="brand-name">Stellar Admin</span>}
        </div>
        <button 
          className="btn-collapse" 
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "展開選單" : "收合選單"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              title={collapsed ? item.name : undefined}
            >
              <div className="item-icon-wrapper">
                <Icon size={20} className="item-icon" />
              </div>
              {!collapsed && <span className="item-text">{item.name}</span>}
              {isActive && !collapsed && <div className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80" 
              alt="管理員頭像" 
              className="user-avatar"
            />
            <div className="status-dot" />
          </div>
          {!collapsed && (
            <div className="user-info">
              <span className="user-name">林雅筑 (Alice)</span>
              <span className="user-role">系統最高管理員</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
