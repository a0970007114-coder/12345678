import React, { useContext, useState } from 'react';
import { OrderContext } from '../context/OrderContext';
import { 
  BarChart3, 
  Download, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShoppingBag,
  Sparkles,
  CheckCircle,
  X
} from 'lucide-react';

export const Analytics = () => {
  const { orders } = useContext(OrderContext);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportType, setExportType] = useState('');

  // Format currency: NT$ 123,456
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('zh-TW', {
      style: 'currency',
      currency: 'TWD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // 1. Calculate best-selling products based on paid orders
  const productSalesMap = orders.reduce((acc, order) => {
    if (order.paymentStatus !== 'paid') return acc;
    order.items.forEach(item => {
      if (!acc[item.name]) {
        acc[item.name] = { 
          name: item.name, 
          category: item.category, 
          quantity: 0, 
          revenue: 0 
        };
      }
      acc[item.name].quantity += item.quantity;
      acc[item.name].revenue += (item.price * item.quantity);
    });
    return acc;
  }, {});

  const bestSellingProducts = Object.values(productSalesMap)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)
    .map((prod, idx) => ({
      ...prod,
      rank: idx + 1,
      trend: idx === 0 || idx === 2 ? 'up' : idx === 4 ? 'down' : 'flat'
    }));

  // 2. Bar Chart Setup: Comparing Daily Sales (Last Week vs This Week)
  const WEEKLY_COMPARISON = [
    { day: '週一', lastWeek: 15000, thisWeek: 18000 },
    { day: '週二', lastWeek: 21000, thisWeek: 24700 },
    { day: '週三', lastWeek: 18500, thisWeek: 22000 },
    { day: '週四', lastWeek: 32000, thisWeek: 38900 },
    { day: '週五', lastWeek: 28000, thisWeek: 25100 },
    { day: '週六', lastWeek: 45000, thisWeek: 52000 },
    { day: '週日', lastWeek: 62000, thisWeek: 73700 }
  ];

  const maxVal = Math.max(...WEEKLY_COMPARISON.flatMap(d => [d.lastWeek, d.thisWeek]));
  const chartHeight = 180;
  const chartWidth = 500;
  const padding = 30;
  const columnWidth = (chartWidth - padding * 2) / WEEKLY_COMPARISON.length;
  const barWidth = 14;

  const handleExport = (type) => {
    setExportType(type);
    setShowExportModal(true);

    // Simulate CSV generation and trigger browser download
    let headers = '訂單編號,收件人,聯絡電話,電子郵件,付款金額,付款狀態,物流狀態,物流公司,物流單號,成立日期\n';
    let rows = orders.map(o => 
      `"${o.id}","${o.customer}","${o.phone}","${o.email}",${o.amount},"${o.paymentStatus}","${o.shippingStatus}","${o.carrier || ''}","${o.trackingNumber || ''}","${o.date}"`
    ).join('\n');
    
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(headers + rows);
    const link = document.createElement('a');
    link.setAttribute('href', csvContent);
    link.setAttribute('download', `Stellar_Report_${type}_20260520.csv`);
    
    // Append and trigger
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="analytics-page-wrapper animate-fade">
      {/* Top Banner Control Row */}
      <div className="analytics-header">
        <div className="header-left">
          <h2>營運數據與深度分析報告</h2>
          <p>這裡提供了您商城的銷售排行、每週對比以及財務報表下載。</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => handleExport('Sales')}>
            <Download size={16} /> 匯出銷售報表 (CSV)
          </button>
          <button className="btn btn-secondary" onClick={() => handleExport('Inventory')}>
            <Download size={16} /> 匯出庫存報表 (CSV)
          </button>
        </div>
      </div>

      {/* Primary Visual Comparison Chart Card */}
      <div className="comparison-chart-card glass-card">
        <div className="card-header">
          <div className="card-header-left">
            <BarChart3 className="header-icon" size={20} />
            <h3>每日營收對比圖 (本週 vs 上週)</h3>
          </div>
          <div className="chart-legend">
            <div className="legend-item-flat">
              <span className="legend-bar-color last-week-bg"></span>
              <span>上週同期</span>
            </div>
            <div className="legend-item-flat">
              <span className="legend-bar-color this-week-bg"></span>
              <span>本週營收</span>
            </div>
          </div>
        </div>

        <div className="chart-body">
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} width="100%" height="100%">
            {/* Grid background lines */}
            <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="var(--border-color)" strokeWidth="1" />

            {/* Drawing the Bars */}
            {WEEKLY_COMPARISON.map((d, index) => {
              const xCenter = padding + index * columnWidth + columnWidth / 2;
              
              // Scale heights
              const lastWeekH = (d.lastWeek * (chartHeight - padding * 2)) / (maxVal || 1);
              const thisWeekH = (d.thisWeek * (chartHeight - padding * 2)) / (maxVal || 1);

              // X coords for the two paired bars
              const lastWeekX = xCenter - barWidth - 2;
              const thisWeekX = xCenter + 2;

              // Y coords
              const lastWeekY = chartHeight - padding - lastWeekH;
              const thisWeekY = chartHeight - padding - thisWeekH;

              return (
                <g key={index} className="bar-group">
                  {/* Last Week Bar (Grey/Semi-transparent) */}
                  <rect 
                    x={lastWeekX} 
                    y={lastWeekY} 
                    width={barWidth} 
                    height={lastWeekH} 
                    rx="4" 
                    fill="var(--text-muted)" 
                    opacity="0.35"
                    className="bar-rect"
                  />
                  {/* This Week Bar (Vibrant Indigo Gradient effect) */}
                  <rect 
                    x={thisWeekX} 
                    y={thisWeekY} 
                    width={barWidth} 
                    height={thisWeekH} 
                    rx="4" 
                    fill="url(#indigoGrad)" 
                    className="bar-rect"
                  />
                  
                  {/* Axis Label */}
                  <text 
                    x={xCenter} 
                    y={chartHeight - 10} 
                    textAnchor="middle" 
                    fill="var(--text-muted)" 
                    fontSize="10"
                    fontWeight="500"
                  >
                    {d.day}
                  </text>

                  {/* Value highlights on top of bars */}
                  <text 
                    x={thisWeekX + barWidth / 2} 
                    y={thisWeekY - 6} 
                    textAnchor="middle" 
                    fill="var(--text-primary)" 
                    fontSize="8"
                    fontWeight="600"
                    className="bar-hover-text"
                  >
                    {Math.round(d.thisWeek / 1000)}k
                  </text>
                </g>
              );
            })}

            <defs>
              <linearGradient id="indigoGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-primary)" />
                <stop offset="100%" stopColor="var(--accent-secondary)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Best Sellers & Sales Metrics Grid */}
      <div className="analytics-details-grid">
        
        {/* Top Products Table */}
        <div className="analytics-card-container glass-card">
          <div className="card-header">
            <h3>熱銷商品排行 (已付款銷售額)</h3>
          </div>
          <div className="table-container">
            <table className="custom-table mini-table">
              <thead>
                <tr>
                  <th style={{ width: '60px', textAlign: 'center' }}>排名</th>
                  <th>商品名稱</th>
                  <th>品類</th>
                  <th>售出數量</th>
                  <th style={{ textAlign: 'right' }}>銷售總額</th>
                  <th style={{ width: '80px', textAlign: 'center' }}>趨勢</th>
                </tr>
              </thead>
              <tbody>
                {bestSellingProducts.map((prod) => (
                  <tr key={prod.rank}>
                    <td style={{ textAlign: 'center' }}>
                      <span className={`rank-badge rank-${prod.rank}`}>{prod.rank}</span>
                    </td>
                    <td className="font-bold">{prod.name}</td>
                    <td><span className="cat-pill">{prod.category}</span></td>
                    <td>{prod.quantity} 件</td>
                    <td style={{ textAlign: 'right' }} className="font-bold">
                      {formatCurrency(prod.revenue)}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {prod.trend === 'up' ? (
                        <ArrowUpRight className="trend-icon-up" size={16} />
                      ) : prod.trend === 'down' ? (
                        <ArrowDownRight className="trend-icon-down" size={16} />
                      ) : (
                        <span className="trend-icon-flat">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic Profit Highlights */}
        <div className="analytics-card-container glass-card spacing-card">
          <div className="card-header">
            <h3>星域智能 AI 營運診斷</h3>
          </div>
          <div className="diagnostic-body">
            <div className="diag-item">
              <div className="diag-header-row">
                <Sparkles size={16} className="spark-color" />
                <span className="diag-title">3C 科技品類爆發式成長</span>
              </div>
              <p className="diag-desc">
                本月份 3C 科技類別受惠於 Galaxy S24 Ultra 的熱銷，營收佔比已達整體之 48.6%。建議加大廣告推廣力度，以延續銷售熱度。
              </p>
            </div>

            <div className="diag-item">
              <div className="diag-header-row">
                <Sparkles size={16} className="spark-color" />
                <span className="diag-title">購物車放棄率優化成效</span>
              </div>
              <p className="diag-desc">
                已付款客單價（AOV）達到 NT$20,400。相較於上一季的 NT$19,350，成長了 5.4%，顯示高單價搭售活動取得良好回饋。
              </p>
            </div>

            <div className="diag-item">
              <div className="diag-header-row">
                <Sparkles size={16} className="spark-color" />
                <span className="diag-title">出貨時效與顧客滿意度</span>
              </div>
              <p className="diag-desc">
                目前平均出貨安排時間維持在成立後 4.5 小時內，出貨中訂單佔比已縮減至極低水平，整體配送效率維持卓越水準。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Export Success Modal Pop-up */}
      {showExportModal && (
        <div className="modal-overlay" onClick={() => setShowExportModal(false)}>
          <div className="modal-content export-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row justify-end border-none">
              <button className="btn-close-modal" onClick={() => setShowExportModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="export-success-body">
              <CheckCircle size={50} className="success-color animate-pulse-glow" />
              <h2>{exportType} 數據報表下載成功</h2>
              <p>
                系統已將您的最新資料彙整為 **CSV 格式**，並已安全下載至您的本地下載資料夾中。請確認檔案。
              </p>
              <button className="btn btn-primary" onClick={() => setShowExportModal(false)}>
                我理解了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
