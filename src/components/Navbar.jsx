import React, { useContext, useState } from 'react';
import { OrderContext } from '../context/OrderContext';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Menu,
  CheckCircle,
  Truck,
  AlertCircle
} from 'lucide-react';

export const Navbar = ({ activeTab, toggleMobileSidebar, sidebarCollapsed }) => {
  const { theme, toggleTheme, orders } = useContext(OrderContext);
  const [showNotifications, setShowNotifications] = useState(false);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return '儀表板總覽';
      case 'orders': return '訂單管理系統';
      case 'shipments': return '出貨物流管理';
      case 'analytics': return '營收統計分析';
      case 'settings': return '系統設定參數';
      default: return '電商管理後台';
    }
  };

  // Compute some live notifications
  const pendingOrdersCount = orders.filter(
    o => o.paymentStatus === 'paid' && o.shippingStatus === 'pending'
  ).length;

  const unpaidOrdersCount = orders.filter(o => o.paymentStatus === 'unpaid').length;

  const notifications = [
    {
      id: 1,
      type: 'ship',
      title: '待出貨通知',
      desc: `目前有 ${pendingOrdersCount} 筆已付款訂單等待安排出貨。`,
      time: '剛剛',
      icon: Truck,
      color: 'var(--info)'
    },
    {
      id: 2,
      type: 'payment',
      title: '款項待確認',
      desc: `有 ${unpaidOrdersCount} 筆訂單尚未付款，請持續追蹤款項。`,
      time: '10 分鐘前',
      icon: AlertCircle,
      color: 'var(--warning)'
    },
    {
      id: 3,
      type: 'system',
      title: '系統連線正常',
      desc: '星域管理系統已成功與 AWS 伺服器同步。',
      time: '1 小時前',
      icon: CheckCircle,
      color: 'var(--success)'
    }
  ];

  return (
    <header className={`navbar ${sidebarCollapsed ? 'expanded' : ''}`}>
      <div className="navbar-left">
        <button className="mobile-menu-trigger" onClick={toggleMobileSidebar} title="選單">
          <Menu size={20} />
        </button>
        <h1 className="navbar-page-title">{getPageTitle()}</h1>
      </div>

      <div className="navbar-right">
        {/* Search Bar */}
        <div className="navbar-search-wrapper">
          <Search className="search-icon" size={16} />
          <input 
            type="text" 
            placeholder="搜尋訂單、顧客或商品..." 
            className="navbar-search-input"
          />
        </div>

        {/* Theme Toggle Button */}
        <button 
          className="btn-icon theme-toggle" 
          onClick={toggleTheme}
          title={theme === 'dark' ? '切換為亮色模式' : '切換為深色模式'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notification Bell with Badge */}
        <div className="notification-container">
          <button 
            className="btn-icon bell-btn" 
            onClick={() => setShowNotifications(!showNotifications)}
            title="通知中心"
          >
            <Bell size={18} />
            <span className="bell-badge">3</span>
          </button>

          {showNotifications && (
            <div className="notification-dropdown glass-card animate-slide-up">
              <div className="dropdown-header">
                <h3>即時系統通知</h3>
                <span className="clear-all">全部標示已讀</span>
              </div>
              <div className="dropdown-body">
                {notifications.map((notif) => {
                  const IconComponent = notif.icon;
                  return (
                    <div key={notif.id} className="notification-item">
                      <div 
                        className="notif-icon-circle" 
                        style={{ backgroundColor: notif.color + '20', color: notif.color }}
                      >
                        <IconComponent size={16} />
                      </div>
                      <div className="notif-content">
                        <div className="notif-title-row">
                          <span className="notif-title">{notif.title}</span>
                          <span className="notif-time">{notif.time}</span>
                        </div>
                        <p className="notif-desc">{notif.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="dropdown-footer">
                <button className="btn-view-all">查看所有通知歷史</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
