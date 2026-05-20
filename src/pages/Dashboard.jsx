import React, { useContext, useState } from 'react';
import { OrderContext } from '../context/OrderContext';
import { 
  DollarSign, 
  ShoppingBag, 
  Clock, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingDown,
  ShoppingBasket
} from 'lucide-react';

export const Dashboard = ({ setActiveTab, setSelectedOrderId }) => {
  const { orders, getStats } = useContext(OrderContext);
  const stats = getStats();
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Format currency: NT$ 123,456
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('zh-TW', {
      style: 'currency',
      currency: 'TWD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Pick top 4 recent orders
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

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

  // SVG Chart Data - Mocking 7 days of sales ending May 20
  const CHART_DATA = [
    { label: '5/14', sales: 7260 },
    { label: '5/15', sales: 26600 },
    { label: '5/16', sales: 6600 },
    { label: '5/17', sales: 10800 },
    { label: '5/18', sales: 12500 },
    { label: '5/19', sales: 12200 },
    { label: '5/20', sales: 73700 }
  ];

  // Max value in chart for scaling
  const maxSales = Math.max(...CHART_DATA.map(d => d.sales));
  const chartHeight = 180;
  const chartWidth = 500;
  const padding = 30;

  // Compute SVG Points for Curved Area and Line
  const points = CHART_DATA.map((d, index) => {
    const x = padding + (index * (chartWidth - padding * 2)) / (CHART_DATA.length - 1);
    // Inverse y as SVG 0 is top
    const y = chartHeight - padding - (d.sales * (chartHeight - padding * 2)) / (maxSales || 1);
    return { x, y, label: d.label, val: d.sales };
  });

  // SVG Line path string (Bezier Curve)
  let pathD = '';
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const curr = points[i];
      const next = points[i + 1];
      const cpX1 = curr.x + (next.x - curr.x) / 3;
      const cpY1 = curr.y;
      const cpX2 = curr.x + 2 * (next.x - curr.x) / 3;
      const cpY2 = next.y;
      pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${next.x} ${next.y}`;
    }
  }

  // Path closed for gradient area fill
  const areaD = pathD ? `${pathD} L ${points[points.length - 1].x} ${chartHeight - padding} L ${points[0].x} ${chartHeight - padding} Z` : '';

  // Donut Chart logic for Product Category breakdown
  const categoryCounts = orders.reduce((acc, order) => {
    if (order.paymentStatus !== 'paid') return acc;
    order.items.forEach(item => {
      acc[item.category] = (acc[item.category] || 0) + (item.price * item.quantity);
    });
    return acc;
  }, {});

  const totalCatAmount = Object.values(categoryCounts).reduce((s, v) => s + v, 0);
  const donutRadius = 50;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * donutRadius;
  
  // Custom colors for categories
  const catColors = {
    '3C科技': 'var(--accent-primary)',
    '智慧家電': 'var(--accent-secondary)',
    '居家生活': 'var(--success)',
    '時尚服飾': 'var(--warning)',
    '美妝保養': 'var(--info)'
  };

  let accumulatedPercentage = 0;
  const categoriesList = Object.entries(categoryCounts).map(([cat, amt]) => {
    const percentage = totalCatAmount > 0 ? amt / totalCatAmount : 0;
    const strokeDasharray = `${percentage * circumference} ${circumference}`;
    const strokeDashoffset = -accumulatedPercentage * circumference;
    accumulatedPercentage += percentage;
    return {
      name: cat,
      amount: amt,
      percent: Math.round(percentage * 100),
      strokeDasharray,
      strokeDashoffset,
      color: catColors[cat] || 'var(--text-muted)'
    };
  });

  return (
    <div className="dashboard-wrapper animate-fade">
      {/* Top Banner Row */}
      <div className="dashboard-welcome">
        <h2>您好，林雅筑</h2>
        <p>這是您今日的商城營運概況。所有數據均與主伺服器同步更新。</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        {/* Card 1: Revenue */}
        <div className="kpi-card glass-card">
          <div className="kpi-icon-wrapper rev-color">
            <DollarSign size={22} />
          </div>
          <div className="kpi-info-panel">
            <span className="kpi-title">總營業收入 (已付款)</span>
            <h3 className="kpi-value">{formatCurrency(stats.totalRevenue)}</h3>
            <div className="kpi-trend positive">
              <TrendingUp size={14} />
              <span>+14.8% 較上週</span>
            </div>
          </div>
        </div>

        {/* Card 2: Orders */}
        <div className="kpi-card glass-card">
          <div className="kpi-icon-wrapper ord-color">
            <ShoppingBag size={22} />
          </div>
          <div className="kpi-info-panel">
            <span className="kpi-title">訂單總量 (已成立)</span>
            <h3 className="kpi-value">{stats.totalOrders} <span className="kpi-unit">筆</span></h3>
            <div className="kpi-trend positive">
              <TrendingUp size={14} />
              <span>+8.3% 較上週</span>
            </div>
          </div>
        </div>

        {/* Card 3: Pending Shipments */}
        <div className="kpi-card glass-card">
          <div className="kpi-icon-wrapper ship-color">
            <Clock size={22} />
          </div>
          <div className="kpi-info-panel">
            <span className="kpi-title">待出貨訂單數量</span>
            <h3 className="kpi-value">{stats.pendingShipments} <span className="kpi-unit">筆</span></h3>
            <div className="kpi-trend negative">
              <TrendingDown size={14} />
              <span>-12.5% 本週降</span>
            </div>
          </div>
        </div>

        {/* Card 4: Average Order Value */}
        <div className="kpi-card glass-card">
          <div className="kpi-icon-wrapper aov-color">
            <ShoppingBasket size={22} />
          </div>
          <div className="kpi-info-panel">
            <span className="kpi-title">已付款客單價 (AOV)</span>
            <h3 className="kpi-value">{formatCurrency(stats.averageOrderValue)}</h3>
            <div className="kpi-trend positive">
              <TrendingUp size={14} />
              <span>+5.4% 較上季</span>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Charts Layout Grid */}
      <div className="charts-grid">
        {/* Trend Area Chart (SVG) */}
        <div className="chart-container-card glass-card">
          <div className="card-header">
            <h3>近期銷售營收趨勢圖 (七日)</h3>
            <div className="chart-legend">
              <span className="legend-dot main-trend"></span>
              <span>營收 (NTD)</span>
            </div>
          </div>
          <div className="chart-body">
            <svg 
              className="responsive-svg-chart"
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              width="100%"
              height="100%"
            >
              <defs>
                {/* Area Gradient */}
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.0" />
                </linearGradient>
                {/* Stroke Gradient */}
                <linearGradient id="strokeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--accent-primary)" />
                  <stop offset="100%" stopColor="var(--accent-secondary)" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="var(--border-color)" strokeWidth="1" />

              {/* Area Under Curve */}
              {areaD && <path d={areaD} fill="url(#areaGrad)" />}

              {/* Curved Line Path */}
              {pathD && <path d={pathD} fill="none" stroke="url(#strokeGrad)" strokeWidth="3" strokeLinecap="round" />}

              {/* Data points */}
              {points.map((p, idx) => (
                <g key={idx} className="chart-data-node">
                  {/* Invisible larger hover circle */}
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r="8" 
                    fill="transparent" 
                    cursor="pointer"
                    onMouseEnter={() => setHoveredPoint({ ...p, index: idx })}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                  {/* Decorative dot */}
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r={hoveredPoint?.index === idx ? "5" : "3.5"} 
                    fill="var(--bg-secondary)" 
                    stroke="var(--accent-primary)" 
                    strokeWidth={hoveredPoint?.index === idx ? "3" : "2"}
                    pointerEvents="none"
                    transition="r 0.1s ease"
                  />
                  {/* Date labels */}
                  <text 
                    x={p.x} 
                    y={chartHeight - 10} 
                    textAnchor="middle" 
                    fill="var(--text-muted)" 
                    fontSize="10"
                    fontWeight="500"
                  >
                    {p.label}
                  </text>
                </g>
              ))}

              {/* Hover Value Tooltip Overlay inside SVG */}
              {hoveredPoint && (
                <g transform={`translate(${Math.max(padding + 40, Math.min(chartWidth - padding - 80, hoveredPoint.x))}, ${Math.max(padding + 20, hoveredPoint.y - 30)})`}>
                  <rect 
                    x="-60" 
                    y="-20" 
                    width="120" 
                    height="32" 
                    rx="6" 
                    fill="var(--bg-secondary)" 
                    stroke="var(--border-color)" 
                    strokeWidth="1" 
                    filter="drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.1))"
                  />
                  <text 
                    y="0" 
                    textAnchor="middle" 
                    fill="var(--text-primary)" 
                    fontSize="11" 
                    fontWeight="600"
                  >
                    {formatCurrency(hoveredPoint.val)}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Donut Chart (SVG) */}
        <div className="chart-container-card glass-card">
          <div className="card-header">
            <h3>熱銷商品品類佔比 (營收)</h3>
          </div>
          <div className="donut-chart-body">
            <div className="donut-svg-wrapper">
              <svg viewBox="0 0 140 140" width="100%" height="100%">
                <circle 
                  cx="70" 
                  cy="70" 
                  r={donutRadius} 
                  fill="transparent" 
                  stroke="var(--bg-tertiary)" 
                  strokeWidth={strokeWidth} 
                />
                {categoriesList.map((cat, idx) => (
                  <circle
                    key={idx}
                    cx="70"
                    cy="70"
                    r={donutRadius}
                    fill="transparent"
                    stroke={cat.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={cat.strokeDasharray}
                    strokeDashoffset={cat.strokeDashoffset}
                    transform="rotate(-90 70 70)"
                    strokeLinecap={cat.percent > 2 ? "round" : "butt"}
                    className="donut-segment"
                  />
                ))}
                {/* Center text */}
                <g transform="translate(70, 75)">
                  <text textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">銷售佔比</text>
                  <text textAnchor="middle" fill="var(--text-muted)" fontSize="9" y="14" fontWeight="500">已付款營收</text>
                </g>
              </svg>
            </div>
            <div className="donut-legend">
              {categoriesList.map((cat, idx) => (
                <div key={idx} className="legend-item">
                  <div className="legend-item-left">
                    <span className="legend-badge" style={{ backgroundColor: cat.color }}></span>
                    <span className="legend-name">{cat.name}</span>
                  </div>
                  <span className="legend-value">{cat.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="recent-orders-card glass-card">
        <div className="card-header">
          <h3>最新訂單動態</h3>
          <button className="btn btn-secondary" onClick={() => setActiveTab('orders')}>
            進入訂單管理 <ArrowUpRight size={14} />
          </button>
        </div>
        
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>訂單編號</th>
                <th>顧客姓名</th>
                <th>購買品項</th>
                <th>總金額 (NTD)</th>
                <th>付款狀態</th>
                <th>出貨進度</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="font-code">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>
                    <div className="order-item-desc">
                      {order.items[0].name}
                      {order.items.length > 1 && <span className="item-count-tag">+{order.items.length - 1}</span>}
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
                    <button 
                      className="btn-text-action" 
                      onClick={() => {
                        setSelectedOrderId(order.id);
                        setActiveTab('orders');
                      }}
                    >
                      詳情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
