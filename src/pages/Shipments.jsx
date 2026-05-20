import React, { useContext, useState } from 'react';
import { OrderContext } from '../context/OrderContext';
import { 
  Truck, 
  Package, 
  Calendar, 
  MapPin, 
  Plus, 
  X, 
  CheckCircle,
  Clock,
  ArrowRight,
  User
} from 'lucide-react';

export const Shipments = () => {
  const { orders, shipOrder, updateOrderStatus } = useContext(OrderContext);

  // Modal tracking
  const [shippingOrderId, setShippingOrderId] = useState(null);
  const [carrier, setCarrier] = useState('黑貓宅急便');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingError, setTrackingError] = useState('');

  // Groups
  const pendingOrders = orders.filter(o => o.paymentStatus === 'paid' && o.shippingStatus === 'pending');
  const shippingOrders = orders.filter(o => o.shippingStatus === 'shipping');
  const deliveredOrders = orders.filter(o => o.shippingStatus === 'delivered');

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('zh-TW', {
      style: 'currency',
      currency: 'TWD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const formatDate = (isoStr) => {
    const d = new Date(isoStr);
    return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const handleOpenShipModal = (orderId) => {
    setShippingOrderId(orderId);
    setTrackingNumber('');
    setTrackingError('');
  };

  const handleCloseShipModal = () => {
    setShippingOrderId(null);
  };

  const handleConfirmShipment = (e) => {
    e.preventDefault();
    if (!trackingNumber.trim()) {
      setTrackingError('請填寫物流追蹤單號');
      return;
    }
    shipOrder(shippingOrderId, carrier, trackingNumber);
    handleCloseShipModal();
  };

  const handleMarkAsDelivered = (orderId) => {
    updateOrderStatus(orderId, 'delivered');
  };

  return (
    <div className="shipments-page-wrapper animate-fade">
      {/* Page Header Stats */}
      <div className="shipping-stats-row">
        <div className="ship-stat-card glass-card">
          <div className="stat-icon-circle pending-bg">
            <Clock size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-title">待處理出貨</span>
            <h3>{pendingOrders.length} 筆訂單</h3>
          </div>
        </div>

        <div className="ship-stat-card glass-card">
          <div className="stat-icon-circle shipping-bg">
            <Truck size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-title">配送進行中</span>
            <h3>{shippingOrders.length} 筆訂單</h3>
          </div>
        </div>

        <div className="ship-stat-card glass-card">
          <div className="stat-icon-circle delivered-bg">
            <CheckCircle size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-title">今日已送達</span>
            <h3>{deliveredOrders.length} 筆訂單</h3>
          </div>
        </div>
      </div>

      {/* Kanban Board Container */}
      <div className="kanban-board-container">
        
        {/* Column 1: Pending (待出貨) */}
        <div className="kanban-column">
          <div className="column-header pending-border">
            <div className="column-title-left">
              <span className="column-dot pending-dot"></span>
              <h3>待安排出貨</h3>
            </div>
            <span className="column-count-badge">{pendingOrders.length}</span>
          </div>

          <div className="column-cards-container">
            {pendingOrders.length > 0 ? (
              pendingOrders.map(order => (
                <div key={order.id} className="kanban-card glass-card">
                  <div className="card-top-row">
                    <span className="card-id font-code">{order.id}</span>
                    <span className="card-time"><Calendar size={12} /> {formatDate(order.date)}</span>
                  </div>
                  
                  <div className="card-cust-info">
                    <span className="cust-row"><User size={14} /> {order.customer}</span>
                    <span className="addr-row"><MapPin size={14} /> {order.address}</span>
                  </div>

                  <div className="card-items-info">
                    <Package size={14} className="box-icon" />
                    <span className="items-text">
                      {order.items[0].name}
                      {order.items.length > 1 && ` 等 ${order.items.length} 項`}
                    </span>
                  </div>

                  <div className="card-footer-action">
                    <span className="card-amount">{formatCurrency(order.amount)}</span>
                    <button 
                      className="btn btn-primary btn-sm btn-arrange-ship"
                      onClick={() => handleOpenShipModal(order.id)}
                    >
                      安排出貨 <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-column-placeholder">
                <CheckCircle size={30} className="placeholder-icon success-color" />
                <p>太棒了！所有已付款訂單皆已出貨完成。</p>
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Shipping (出貨中) */}
        <div className="kanban-column">
          <div className="column-header shipping-border">
            <div className="column-title-left">
              <span className="column-dot shipping-dot"></span>
              <h3>物流配送中</h3>
            </div>
            <span className="column-count-badge">{shippingOrders.length}</span>
          </div>

          <div className="column-cards-container">
            {shippingOrders.length > 0 ? (
              shippingOrders.map(order => (
                <div key={order.id} className="kanban-card glass-card">
                  <div className="card-top-row">
                    <span className="card-id font-code">{order.id}</span>
                    <span className="card-time"><Calendar size={12} /> {formatDate(order.date)}</span>
                  </div>

                  <div className="card-cust-info">
                    <span className="cust-row"><User size={14} /> {order.customer}</span>
                    <span className="carrier-badge">{order.carrier}</span>
                  </div>

                  <div className="tracking-display-box">
                    <span className="tracking-lbl">物流單號:</span>
                    <span className="tracking-val font-code">{order.trackingNumber}</span>
                  </div>

                  <div className="card-items-info">
                    <Package size={14} className="box-icon" />
                    <span className="items-text">
                      {order.items[0].name}
                      {order.items.length > 1 && ` 等 ${order.items.length} 項`}
                    </span>
                  </div>

                  <div className="card-footer-action">
                    <span className="card-amount">{formatCurrency(order.amount)}</span>
                    <button 
                      className="btn btn-secondary btn-sm btn-mark-delivered"
                      onClick={() => handleMarkAsDelivered(order.id)}
                    >
                      簽收送達
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-column-placeholder">
                <Truck size={30} className="placeholder-icon mute-color" />
                <p>目前沒有配送中的訂單。</p>
              </div>
            )}
          </div>
        </div>

        {/* Column 3: Delivered (已送達) */}
        <div className="kanban-column">
          <div className="column-header delivered-border">
            <div className="column-title-left">
              <span className="column-dot delivered-dot"></span>
              <h3>配送已送達</h3>
            </div>
            <span className="column-count-badge">{deliveredOrders.length}</span>
          </div>

          <div className="column-cards-container">
            {deliveredOrders.length > 0 ? (
              deliveredOrders.map(order => (
                <div key={order.id} className="kanban-card glass-card card-delivered-style">
                  <div className="card-top-row">
                    <span className="card-id font-code">{order.id}</span>
                    <span className="card-time"><Calendar size={12} /> {formatDate(order.date)}</span>
                  </div>

                  <div className="card-cust-info">
                    <span className="cust-row"><User size={14} /> {order.customer}</span>
                    <div className="delivered-tag-row">
                      <span className="carrier-badge">{order.carrier}</span>
                      <span className="delivered-badge-pill">已簽收</span>
                    </div>
                  </div>

                  <div className="tracking-display-box tracking-delivered">
                    <span className="tracking-lbl">物流單號:</span>
                    <span className="tracking-val font-code">{order.trackingNumber}</span>
                  </div>

                  <div className="card-items-info">
                    <Package size={14} className="box-icon" />
                    <span className="items-text">
                      {order.items[0].name}
                      {order.items.length > 1 && ` 等 ${order.items.length} 項`}
                    </span>
                  </div>

                  <div className="card-footer-action justify-end">
                    <span className="card-amount bold-only">{formatCurrency(order.amount)}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-column-placeholder">
                <Package size={30} className="placeholder-icon mute-color" />
                <p>今天尚無送達簽收紀錄。</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Arrange Shipment Modal Dialog */}
      {shippingOrderId && (
        <div className="modal-overlay" onClick={handleCloseShipModal}>
          <div className="modal-content mini-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <div className="modal-title-panel">
                <Truck className="title-icon color-accent" />
                <div>
                  <h2>安排物流出貨</h2>
                  <p>訂單編號：{shippingOrderId}</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={handleCloseShipModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmShipment}>
              <div className="modal-body-content">
                <div className="form-group">
                  <label className="form-label">選擇合作物流商</label>
                  <select 
                    value={carrier} 
                    onChange={(e) => setCarrier(e.target.value)}
                    className="form-select"
                  >
                    <option value="黑貓宅急便">黑貓宅急便 (宅急便包裹)</option>
                    <option value="順豐速運">順豐速運 (兩岸國際快遞)</option>
                    <option value="中華郵政">中華郵政 (快捷/常規包裹)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">輸入物流追蹤單號</label>
                  <input 
                    type="text" 
                    placeholder="請輸入物流追蹤碼 (如 SF1234567)" 
                    value={trackingNumber}
                    onChange={(e) => {
                      setTrackingNumber(e.target.value);
                      if (e.target.value.trim()) setTrackingError('');
                    }}
                    className={`form-input ${trackingError ? 'border-danger' : ''}`}
                    autoFocus
                  />
                  {trackingError && <span className="input-error-msg">{trackingError}</span>}
                </div>
              </div>

              <div className="modal-footer-row">
                <button type="button" className="btn btn-secondary" onClick={handleCloseShipModal}>取消</button>
                <button type="submit" className="btn btn-primary">確認出貨</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
