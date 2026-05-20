import React, { useContext, useState, useEffect } from 'react';
import { OrderContext } from '../context/OrderContext';
import { 
  Search, 
  Filter, 
  Eye, 
  FileText, 
  X,
  CreditCard,
  Truck,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export const Orders = ({ selectedOrderId, setSelectedOrderId }) => {
  const { 
    orders, 
    updateOrderStatus, 
    updatePaymentStatus, 
    shipOrder 
  } = useContext(OrderContext);

  const [search, setSearch] = useState('');
  const [payFilter, setPayFilter] = useState('all');
  const [shipFilter, setShipFilter] = useState('all');
  
  // Modal tracking
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);

  // If a selectedOrderId is passed from parent (e.g. from Dashboard click), open modal
  useEffect(() => {
    if (selectedOrderId) {
      const order = orders.find(o => o.id === selectedOrderId);
      if (order) {
        setActiveOrder(order);
        setIsModalOpen(true);
      }
    }
  }, [selectedOrderId, orders]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveOrder(null);
    setSelectedOrderId(null); // Clear in parent
  };

  const handleOpenModal = (order) => {
    setActiveOrder(order);
    setIsModalOpen(true);
  };

  // Filter Logic
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.phone.includes(search);
    
    const matchesPay = payFilter === 'all' || order.paymentStatus === payFilter;
    const matchesShip = shipFilter === 'all' || order.shippingStatus === shipFilter;

    return matchesSearch && matchesPay && matchesShip;
  });

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('zh-TW', {
      style: 'currency',
      currency: 'TWD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const getStatusBadgeClass = (status, type) => {
    if (type === 'payment') {
      if (status === 'paid') return 'badge badge-paid';
      if (status === 'unpaid') return 'badge badge-unpaid';
      return 'badge badge-refunded';
    } else {
      if (status === 'pending') return 'badge badge-pending';
      if (status === 'shipping') return 'badge badge-shipping';
      if (status === 'delivered') return 'badge badge-delivered';
      return 'badge badge-cancelled';
    }
  };

  const getStatusText = (status) => {
    const mapping = {
      paid: '已付款', unpaid: '未付款', refunded: '已退款',
      pending: '待出貨', shipping: '出貨中', delivered: '已送達', cancelled: '已取消'
    };
    return mapping[status] || status;
  };

  const formatDate = (isoStr) => {
    const d = new Date(isoStr);
    return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className="orders-page-wrapper animate-fade">
      {/* Search and Filters Card */}
      <div className="filters-card glass-card">
        <div className="filters-row">
          {/* Keyword Search */}
          <div className="search-group">
            <Search className="search-icon-inside" size={16} />
            <input 
              type="text" 
              placeholder="搜尋訂單編號、顧客姓名或電話..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="filter-search-input"
            />
          </div>

          {/* Filters right */}
          <div className="filters-selects">
            <div className="select-wrapper">
              <span className="select-label">付款狀態</span>
              <select 
                value={payFilter} 
                onChange={(e) => setPayFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">全部狀態</option>
                <option value="paid">已付款</option>
                <option value="unpaid">未付款</option>
                <option value="refunded">已退款</option>
              </select>
            </div>

            <div className="select-wrapper">
              <span className="select-label">出貨進度</span>
              <select 
                value={shipFilter} 
                onChange={(e) => setShipFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">全部進度</option>
                <option value="pending">待出貨</option>
                <option value="shipping">出貨中</option>
                <option value="delivered">已送達</option>
                <option value="cancelled">已取消</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="orders-table-card glass-card">
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>訂單成立時間</th>
                <th>訂單編號</th>
                <th>顧客資料</th>
                <th>商品項目明細</th>
                <th>訂單金額</th>
                <th>付款狀態</th>
                <th>出貨進度</th>
                <th>操作管理</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{formatDate(order.date)}</td>
                    <td className="font-code font-bold">{order.id}</td>
                    <td>
                      <div className="customer-info-col">
                        <span className="cust-name">{order.customer}</span>
                        <span className="cust-phone">{order.phone}</span>
                      </div>
                    </td>
                    <td>
                      <div className="order-items-list-cell">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="cell-item-row">
                            <span className="cell-item-name">{it.name}</span>
                            <span className="cell-item-qty">x{it.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="font-bold">{formatCurrency(order.amount)}</td>
                    <td>
                      <span className={getStatusBadgeClass(order.paymentStatus, 'payment')}>
                        {getStatusText(order.paymentStatus)}
                      </span>
                    </td>
                    <td>
                      <span className={getStatusBadgeClass(order.shippingStatus, 'shipping')}>
                        {getStatusText(order.shippingStatus)}
                      </span>
                    </td>
                    <td>
                      <div className="actions-button-group">
                        <button 
                          className="btn-icon-action" 
                          onClick={() => handleOpenModal(order)}
                          title="查看詳情與管理狀態"
                        >
                          <Eye size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-table-cell">
                    查無符合篩選條件的訂單資料。
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Detail Modal */}
      {isModalOpen && activeOrder && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content orders-modal" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="modal-header-row">
              <div className="modal-title-panel">
                <FileText className="title-icon" />
                <div>
                  <h2>訂單詳情：{activeOrder.id}</h2>
                  <p>成立時間：{formatDate(activeOrder.date)}</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={handleCloseModal}>
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body-content">
              {/* Top Details Grid */}
              <div className="details-info-grid">
                {/* Customer Information */}
                <div className="detail-section-card">
                  <h3>顧客收件資訊</h3>
                  <div className="info-item">
                    <span className="info-lbl">姓名：</span>
                    <span className="info-val font-bold">{activeOrder.customer}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-lbl">電話：</span>
                    <span className="info-val">{activeOrder.phone}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-lbl">Email：</span>
                    <span className="info-val">{activeOrder.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-lbl">寄送地址：</span>
                    <span className="info-val">{activeOrder.address}</span>
                  </div>
                  {activeOrder.note && (
                    <div className="info-item note-item">
                      <span className="info-lbl">備註：</span>
                      <span className="info-val">{activeOrder.note}</span>
                    </div>
                  )}
                </div>

                {/* Status & Carrier Info */}
                <div className="detail-section-card">
                  <h3>訂單狀態與物流物流</h3>
                  <div className="info-item">
                    <span className="info-lbl">付款狀態：</span>
                    <span className={getStatusBadgeClass(activeOrder.paymentStatus, 'payment')}>
                      {getStatusText(activeOrder.paymentStatus)}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-lbl">出貨進度：</span>
                    <span className={getStatusBadgeClass(activeOrder.shippingStatus, 'shipping')}>
                      {getStatusText(activeOrder.shippingStatus)}
                    </span>
                  </div>
                  {activeOrder.carrier && (
                    <>
                      <div className="info-item">
                        <span className="info-lbl">物流業者：</span>
                        <span className="info-val font-bold">{activeOrder.carrier}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-lbl">追蹤單號：</span>
                        <span className="info-val font-code font-bold color-accent">{activeOrder.trackingNumber}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Itemized Order list */}
              <div className="order-items-table-section">
                <h3>訂購商品項目清單</h3>
                <div className="table-container border-table">
                  <table className="custom-table mini-table">
                    <thead>
                      <tr>
                        <th>類別</th>
                        <th>商品名稱</th>
                        <th>單價</th>
                        <th>數量</th>
                        <th style={{ textAlign: 'right' }}>小計</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeOrder.items.map((item, idx) => (
                        <tr key={idx}>
                          <td><span className="cat-pill">{item.category}</span></td>
                          <td>{item.name}</td>
                          <td>{formatCurrency(item.price)}</td>
                          <td>{item.quantity} 件</td>
                          <td style={{ textAlign: 'right' }} className="font-bold">
                            {formatCurrency(item.price * item.quantity)}
                          </td>
                        </tr>
                      ))}
                      <tr className="total-row">
                        <td colSpan="4" className="text-right">應付總金額：</td>
                        <td style={{ textAlign: 'right' }} className="font-bold font-xl color-accent">
                          {formatCurrency(activeOrder.amount)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Interactive Status Controls */}
              <div className="admin-status-control-section">
                <h3>管理控制台 (更新狀態)</h3>
                <div className="controls-grid">
                  {/* Payment controls */}
                  <div className="control-group-box">
                    <label className="control-label"><CreditCard size={14} /> 變更付款狀態</label>
                    <select 
                      value={activeOrder.paymentStatus}
                      onChange={(e) => {
                        updatePaymentStatus(activeOrder.id, e.target.value);
                        // Update active order modal state immediately
                        setActiveOrder(prev => ({ ...prev, paymentStatus: e.target.value }));
                      }}
                      className="form-select status-control-select"
                    >
                      <option value="unpaid">未付款 (Unpaid)</option>
                      <option value="paid">已付款 (Paid)</option>
                      <option value="refunded">已退款 (Refunded)</option>
                    </select>
                  </div>

                  {/* Shipping controls */}
                  <div className="control-group-box">
                    <label className="control-label"><Truck size={14} /> 變更出貨進度</label>
                    <select 
                      value={activeOrder.shippingStatus}
                      onChange={(e) => {
                        updateOrderStatus(activeOrder.id, e.target.value);
                        // Update active order modal state immediately
                        setActiveOrder(prev => ({ ...prev, shippingStatus: e.target.value }));
                      }}
                      disabled={activeOrder.shippingStatus === 'shipping' && !activeOrder.carrier} // If shipping, use shipment page to update carrier
                      className="form-select status-control-select"
                    >
                      <option value="pending">待出貨 (Pending)</option>
                      <option value="shipping" disabled>配送中 (Shipping)</option>
                      <option value="delivered">已送達 (Delivered)</option>
                      <option value="cancelled">已取消 (Cancelled)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer-row">
              <button className="btn btn-secondary" onClick={handleCloseModal}>關閉視窗</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
