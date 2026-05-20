import React, { createContext, useState, useEffect } from 'react';

export const OrderContext = createContext();

// Mock Initial Data Set
const INITIAL_ORDERS = [
  {
    id: 'ST-20260520-001',
    customer: '林志明',
    phone: '0912-345-678',
    email: 'chihming.lin@example.com',
    items: [
      { name: 'Samsung Galaxy S24 Ultra 512GB', price: 38900, quantity: 1, category: '3C科技' }
    ],
    amount: 38900,
    paymentStatus: 'paid',
    shippingStatus: 'pending',
    carrier: null,
    trackingNumber: null,
    date: '2026-05-20T09:15:30Z',
    address: '台北市大安區信義路三段 100 號 5 樓',
    note: '希望在晚上配送，謝謝。'
  },
  {
    id: 'ST-20260520-002',
    customer: '陳雅婷',
    phone: '0928-888-777',
    email: 'yating.chen@example.com',
    items: [
      { name: '智慧全能雷射掃地機器人', price: 15800, quantity: 1, category: '智慧家電' },
      { name: '輕量化無線手持吸塵器', price: 8900, quantity: 1, category: '智慧家電' }
    ],
    amount: 24700,
    paymentStatus: 'paid',
    shippingStatus: 'shipping',
    carrier: '黑貓宅急便',
    trackingNumber: 'T12345678',
    date: '2026-05-20T08:30:00Z',
    address: '新北市板橋區縣民大道二段 5 號 12 樓',
    note: ''
  },
  {
    id: 'ST-20260520-003',
    customer: '張惠雯',
    phone: '0935-123-456',
    email: 'huiwen.chang@example.com',
    items: [
      { name: '北歐風麥飯石陶瓷不沾鍋具組', price: 3200, quantity: 1, category: '居家生活' }
    ],
    amount: 3200,
    paymentStatus: 'unpaid',
    shippingStatus: 'pending',
    carrier: null,
    trackingNumber: null,
    date: '2026-05-20T07:45:00Z',
    address: '台中市西屯區台灣大道三段 99 號',
    note: '會盡快轉帳付款，感謝！'
  },
  {
    id: 'ST-20260520-004',
    customer: '黃冠宇',
    phone: '0975-654-321',
    email: 'kuanyu.huang@example.com',
    items: [
      { name: '極速磁感機械式電競鍵盤', price: 4500, quantity: 1, category: '3C科技' },
      { name: 'RGB 專業高精度電競滑鼠', price: 2400, quantity: 1, category: '3C科技' }
    ],
    amount: 6900,
    paymentStatus: 'paid',
    shippingStatus: 'delivered',
    carrier: '順豐速運',
    trackingNumber: 'SF98765432',
    date: '2026-05-20T06:12:00Z',
    address: '高雄市苓雅區四維三路 2 號 8 樓',
    note: ''
  },
  {
    id: 'ST-20260519-001',
    customer: '謝美玲',
    phone: '0905-222-333',
    email: 'meiling.hsieh@example.com',
    items: [
      { name: '義大利真皮極簡短夾', price: 1800, quantity: 1, category: '時尚服飾' },
      { name: '100% 澳洲純羊毛保暖圍巾', price: 2500, quantity: 1, category: '時尚服飾' }
    ],
    amount: 4300,
    paymentStatus: 'paid',
    shippingStatus: 'delivered',
    carrier: '中華郵政',
    trackingNumber: 'PO55667788',
    date: '2026-05-19T14:22:00Z',
    address: '桃園市桃園區中正路 300 號',
    note: '送禮用，請勿附紙本明細'
  },
  {
    id: 'ST-20260519-002',
    customer: '吳家豪',
    phone: '0988-999-000',
    email: 'chiahao.wu@example.com',
    items: [
      { name: 'ANC 主動降噪無線藍牙耳機', price: 7900, quantity: 1, category: '3C科技' }
    ],
    amount: 7900,
    paymentStatus: 'paid',
    shippingStatus: 'pending',
    carrier: null,
    trackingNumber: null,
    date: '2026-05-19T10:05:00Z',
    address: '台南市東區大學路 1 號',
    note: ''
  },
  {
    id: 'ST-20260518-001',
    customer: '曾品睿',
    phone: '0919-444-555',
    email: 'pinjui.tseng@example.com',
    items: [
      { name: '雙烤箱觸控多功能氣炸鍋', price: 4200, quantity: 1, category: '智慧家電' }
    ],
    amount: 4200,
    paymentStatus: 'refunded',
    shippingStatus: 'cancelled',
    carrier: null,
    trackingNumber: null,
    date: '2026-05-18T16:40:00Z',
    address: '新竹市東區光復路二段 101 號',
    note: '買錯款式，已申請退款'
  },
  {
    id: 'ST-20260518-002',
    customer: '李明輝',
    phone: '0956-777-888',
    email: 'minghui.lee@example.com',
    items: [
      { name: 'Stellar 人體工學 3D 高彈網椅', price: 12500, quantity: 1, category: '居家生活' }
    ],
    amount: 12500,
    paymentStatus: 'paid',
    shippingStatus: 'shipping',
    carrier: '順豐速運',
    trackingNumber: 'SF77889911',
    date: '2026-05-18T11:15:00Z',
    address: '基隆市仁愛區愛三路 90 號',
    note: '大樓有管理員可代收。'
  },
  {
    id: 'ST-20260517-001',
    customer: '蔡佩君',
    phone: '0933-444-333',
    email: 'peichun.tsai@example.com',
    items: [
      { name: '超導奢華深層保濕精華液 50ml', price: 3500, quantity: 2, category: '美妝保養' }
    ],
    amount: 7000,
    paymentStatus: 'paid',
    shippingStatus: 'delivered',
    carrier: '黑貓宅急便',
    trackingNumber: 'T88776655',
    date: '2026-05-17T15:30:00Z',
    address: '彰化市中山路二段 400 號',
    note: ''
  },
  {
    id: 'ST-20260517-002',
    customer: '楊子晴',
    phone: '0966-123-789',
    email: 'tching.yang@example.com',
    items: [
      { name: '北歐木質極簡落地立燈', price: 2100, quantity: 1, category: '居家生活' },
      { name: '超慢回彈釋壓立體記憶枕', price: 850, quantity: 2, category: '居家生活' }
    ],
    amount: 3800,
    paymentStatus: 'unpaid',
    shippingStatus: 'pending',
    carrier: null,
    trackingNumber: null,
    date: '2026-05-17T09:12:00Z',
    address: '屏東縣屏東市自由路 50 號',
    note: ''
  },
  {
    id: 'ST-20260516-001',
    customer: '周杰倫',
    phone: '0918-999-999',
    email: 'jay.chou@example.com',
    items: [
      { name: '重磅法式刺繡落肩寬鬆帽T', price: 1500, quantity: 2, category: '時尚服飾' }
    ],
    amount: 3000,
    paymentStatus: 'paid',
    shippingStatus: 'delivered',
    carrier: '中華郵政',
    trackingNumber: 'PO99008877',
    date: '2026-05-16T18:22:00Z',
    address: '台北市信義區松智路 1 號',
    note: '這件很屌，請包裝精美一點'
  },
  {
    id: 'ST-20260516-002',
    customer: '許巧薇',
    phone: '0922-333-111',
    email: 'chiaowei.hsu@example.com',
    items: [
      { name: '頂級保加利亞有機玫瑰精油 10ml', price: 1200, quantity: 3, category: '美妝保養' }
    ],
    amount: 3600,
    paymentStatus: 'paid',
    shippingStatus: 'pending',
    carrier: null,
    trackingNumber: null,
    date: '2026-05-16T10:05:00Z',
    address: '宜蘭縣宜蘭市神農路一段 1 號',
    note: ''
  },
  {
    id: 'ST-20260515-001',
    customer: '羅盛勳',
    phone: '0963-777-555',
    email: 'shengshun.luo@example.com',
    items: [
      { name: 'iPad Air 10.9吋 256GB WiFi', price: 21900, quantity: 1, category: '3C科技' },
      { name: '主動式觸控高精度電磁筆', price: 3200, quantity: 1, category: '3C科技' }
    ],
    amount: 25100,
    paymentStatus: 'paid',
    shippingStatus: 'delivered',
    carrier: '順豐速運',
    trackingNumber: 'SF44332211',
    date: '2026-05-15T14:45:00Z',
    address: '苗栗縣苗栗市府前路 1 號',
    note: ''
  },
  {
    id: 'ST-20260515-002',
    customer: '鄧佳華',
    phone: '0987-878-878',
    email: 'jiahua.deng@example.com',
    items: [
      { name: '搞怪暴牙派對道具眼鏡', price: 150, quantity: 10, category: '時尚服飾' }
    ],
    amount: 1500,
    paymentStatus: 'unpaid',
    shippingStatus: 'pending',
    carrier: null,
    trackingNumber: null,
    date: '2026-05-15T11:30:00Z',
    address: '新竹縣竹北市光明六路 10 號',
    note: '哈哈！帥氣度爆表'
  },
  {
    id: 'ST-20260514-001',
    customer: '趙怡婷',
    phone: '0970-111-222',
    email: 'yiting.chao@example.com',
    items: [
      { name: '法式優雅氣質拼接洋裝', price: 2280, quantity: 1, category: '時尚服飾' },
      { name: '歐美復古雙排扣毛呢大衣', price: 4980, quantity: 1, category: '時尚服飾' }
    ],
    amount: 7260,
    paymentStatus: 'paid',
    shippingStatus: 'delivered',
    carrier: '黑貓宅急便',
    trackingNumber: 'T11223344',
    date: '2026-05-14T09:05:00Z',
    address: '嘉義市東區中山路 199 號',
    note: ''
  }
];

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('stellar_orders');
    return savedOrders ? JSON.parse(savedOrders) : INITIAL_ORDERS;
  });

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('stellar_theme');
    return savedTheme ? savedTheme : 'dark'; // Default to premium dark theme
  });

  // Sync state to local storage and update body attribute
  useEffect(() => {
    localStorage.setItem('stellar_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('stellar_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.id === orderId) {
          // If status changes to cancelled, also cancel shipment
          let update = { ...order, shippingStatus: newStatus };
          if (newStatus === 'cancelled') {
            update.shippingStatus = 'cancelled';
          } else if (newStatus === 'delivered') {
            update.shippingStatus = 'delivered';
          }
          return update;
        }
        return order;
      })
    );
  };

  const updatePaymentStatus = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.id === orderId) {
          return { ...order, paymentStatus: newStatus };
        }
        return order;
      })
    );
  };

  const shipOrder = (orderId, carrier, trackingNumber) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.id === orderId) {
          return {
            ...order,
            shippingStatus: 'shipping',
            carrier,
            trackingNumber,
            paymentStatus: 'paid' // shipping usually means paid or COD; force paid for our demo
          };
        }
        return order;
      })
    );
  };

  // Helper calculation for stats
  const getStats = () => {
    const totalRevenue = orders
      .filter(o => o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.amount, 0);

    const totalOrders = orders.length;

    const pendingShipments = orders.filter(
      o => o.paymentStatus === 'paid' && o.shippingStatus === 'pending'
    ).length;

    const completedPayments = orders.filter(o => o.paymentStatus === 'paid').length;
    const paymentRate = totalOrders > 0 
      ? Math.round((completedPayments / totalOrders) * 100) 
      : 0;

    const averageOrderValue = completedPayments > 0
      ? Math.round(totalRevenue / completedPayments)
      : 0;

    return {
      totalRevenue,
      totalOrders,
      pendingShipments,
      paymentRate,
      averageOrderValue
    };
  };

  return (
    <OrderContext.Provider value={{
      orders,
      theme,
      toggleTheme,
      updateOrderStatus,
      updatePaymentStatus,
      shipOrder,
      getStats
    }}>
      {children}
    </OrderContext.Provider>
  );
};
