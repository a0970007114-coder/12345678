import React, { useState } from 'react';
import { 
  Settings, 
  Store, 
  BellRing, 
  ShieldCheck, 
  Cpu, 
  Save, 
  Globe,
  Database,
  Cloud,
  CheckCircle,
  RefreshCw
} from 'lucide-react';

export const SettingsPage = () => {
  const [storeName, setStoreName] = useState('星域跨國旗艦電商 - Stellar Shop');
  const [email, setEmail] = useState('contact@stellar-shop.com');
  const [phone, setPhone] = useState('+886 2 2345 6789');
  
  // Toggle states
  const [enableMailNotif, setEnableMailNotif] = useState(true);
  const [enableAutoShip, setEnableAutoShip] = useState(false);
  const [enableAuditLogs, setEnableAuditLogs] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Syncing states
  const [isSyncing, setIsSyncing] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setShowSaveToast(true);
      setTimeout(() => setShowSaveToast(false), 3000);
    }, 1200);
  };

  return (
    <div className="settings-page-wrapper animate-fade">
      {/* Toast Notification */}
      {showSaveToast && (
        <div className="save-toast-notification glass-card animate-slide-up">
          <CheckCircle size={16} className="success-color" />
          <span>系統設定已安全儲存，並同步至雲端伺服器！</span>
        </div>
      )}

      {/* Grid Settings Layout */}
      <div className="settings-grid">
        <form onSubmit={handleSaveSettings} className="settings-form-col">
          {/* Section 1: Store profile */}
          <div className="settings-section-card glass-card">
            <div className="section-title-row">
              <Store className="section-icon" size={18} />
              <h3>基本商城營運參數</h3>
            </div>
            
            <div className="form-group">
              <label className="form-label">商城正式名稱</label>
              <input 
                type="text" 
                value={storeName} 
                onChange={(e) => setStoreName(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">客服信箱</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">聯絡電話</label>
                <input 
                  type="text" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Notifications */}
          <div className="settings-section-card glass-card">
            <div className="section-title-row">
              <BellRing className="section-icon" size={18} />
              <h3>自動通知與出貨設定</h3>
            </div>

            <div className="toggles-list">
              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <span className="toggle-name">啟用新訂單電子郵件提醒</span>
                  <span className="toggle-desc">當顧客下單且付款完成後，自動發送統計信件給管理員。</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={enableMailNotif}
                    onChange={(e) => setEnableMailNotif(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <span className="toggle-name">自動安排物流配送 (模擬)</span>
                  <span className="toggle-desc">系統在款項入帳後，將自動指派合作物流廠商並填妥追蹤單號。</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={enableAutoShip}
                    onChange={(e) => setEnableAutoShip(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <span className="toggle-name">維護模式</span>
                  <span className="toggle-desc">將前端展示商城進入離線維護狀態，僅保留後台管理操作。</span>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={maintenanceMode}
                    onChange={(e) => setMaintenanceMode(e.target.checked)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Save Action */}
          <div className="form-action-row">
            <button type="submit" className="btn btn-primary" disabled={isSyncing}>
              {isSyncing ? (
                <>
                  <RefreshCw className="spinner-icon animate-spin" size={16} />
                  正在儲存變更...
                </>
              ) : (
                <>
                  <Save size={16} /> 儲存設定變更
                </>
              )}
            </button>
          </div>
        </form>

        {/* Section 3: Server Health Status Info */}
        <div className="settings-sidebar-col">
          <div className="settings-section-card glass-card server-status-card">
            <div className="section-title-row">
              <Cpu className="section-icon" size={18} />
              <h3>系統基礎狀態</h3>
            </div>

            <div className="server-status-list">
              <div className="status-item">
                <div className="status-item-left">
                  <Cloud size={16} className="color-success" />
                  <span className="status-label">雲端代管伺服器</span>
                </div>
                <span className="status-badge-pill active-pill">已連線至 Vercel</span>
              </div>

              <div className="status-item">
                <div className="status-item-left">
                  <Database size={16} className="color-success" />
                  <span className="status-label">雲端 PostgreSQL 資料庫</span>
                </div>
                <span className="status-badge-pill active-pill">運行良好 (0.8ms)</span>
              </div>

              <div className="status-item">
                <div className="status-item-left">
                  <Globe size={16} className="color-success" />
                  <span className="status-label">SSL 加密安全憑證</span>
                </div>
                <span className="status-badge-pill active-pill">安全加密驗證啟用</span>
              </div>

              <div className="status-item">
                <div className="status-item-left">
                  <ShieldCheck size={16} className="color-success" />
                  <span className="status-label">管理員權限級別</span>
                </div>
                <span className="status-badge-pill level-pill">ROOT 特權權限</span>
              </div>
            </div>

            <hr className="divider" />

            <div className="build-info-box">
              <span className="build-label">當前部署版本：</span>
              <span className="build-val font-code">stellar-dashboard@v0.1.0-release</span>
              
              <span className="build-label margin-top">最後編譯日期：</span>
              <span className="build-val">2026-05-20 13:21:50</span>
              
              <span className="build-label margin-top">代託管端點：</span>
              <span className="build-val link-val">stellar-admin-dashboard.vercel.app</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
