# 🌌 星域電商後台管理系統 | Stellar Admin Dashboard

這是一個為現代化電商精心打造的高級後台儀表板管理系統。專案使用 **React + Vite** 建構，採用簡潔、科技感與卡片式毛玻璃效果（Glassmorphism）的視覺設計，並具備高度互動的數據圖表與流暢的動態操作體驗。

---

## ✨ 核心設計與功能特色

- **經典後台佈局**：採用「左側 Sidebar + 上方 Navbar + 主內容區」經典 Dashboard 版型，支援側邊欄收合與行動端響應式抽屜選單。
- **全域狀態管理 (`OrderContext`)**：
  - 模擬後端真實資料庫的運作，支援資料狀態連動。
  - 主題色切換：支援**科技感深色模式 (預設)** 與**極簡毛玻璃亮色模式**。
- **儀表板總覽 (Dashboard)**：
  - KPI 營運指標卡：總營收、訂單數、待出貨、客單價（AOV）。
  - **自訂 React SVG 圖表**：包含七日銷售趨勢折線圖（漸層渲染、滑鼠懸浮節點即時數值提示）與品類營收佔比環形圖，無需依賴繁重的第三方圖表庫，100% 響應式且加載極速。
  - 最新訂單即時動態追蹤。
- **訂單管理系統 (Orders)**：
  - 支援關鍵字搜尋（訂單號、姓名、電話）與多重狀態過濾（付款狀態、出貨狀態）。
  - 詳細收據彈窗 (Modal)：顯示完整收件資料、詳細發票項目對帳表，並可即時更新付款與出貨狀態。
- **出貨物流管理 (Shipments)**：
  - **三欄式物流看板 (Kanban)**：待安排出貨 ➔ 物流配送中 ➔ 配送已送達。
  - 出貨安排抽屜：填寫合作物流商（黑貓、順豐、中華郵政）及追蹤單號，卡片將即時以動畫效果跨欄位移動，並同步更新全系統數據。
- **營收統計分析 (Analytics)**：
  - 本週與上週同期每日營收長條圖對比。
  - 熱銷商品排行榜與 AI 智能診斷分析面板。
  - **報表導出功能**：可一鍵即時產生並安全下載最新訂單/庫存 CSV 檔案。
- **系統設定參數 (Settings)**：
  - 管理基本商城營運參數、自動化通知開關，並具備雲端伺服器 (Vercel) 與資料庫健康檢查面板。

---

## 📂 專案檔案架構

```text
c:\Users\Xin\Desktop\0520\
├── index.html           # 前端進入點 HTML (配置Outfit, Inter字型)
├── package.json         # 專案依賴與腳本定義
├── vite.config.js       # Vite 編譯設定
├── vercel.json          # Vercel SPA 路由重定向設定
├── README.md            # 本說明文件
└── src/
    ├── main.jsx         # React 初始化掛載入口
    ├── App.jsx          # 應用程式主導航與佈局
    ├── components/
    │   ├── Sidebar.jsx  # 左側導覽列 (支援展開收合)
    │   └── Navbar.jsx   # 上方工作列 (搜尋、通知中心、主題切換)
    ├── context/
    │   └── OrderContext.jsx # 全域狀態與業務邏輯資料庫
    ├── pages/
    │   ├── Dashboard.jsx # 儀表板總覽
    │   ├── Orders.jsx    # 訂單管理列表與詳情
    │   ├── Shipments.jsx # 物流出貨看板
    │   ├── Analytics.jsx # 營收對比與商品排行
    │   └── Settings.jsx  # 系統設定參數
    └── styles/
        └── index.css    # 全域設計系統 Token、毛玻璃卡片、徽章、表格與響應式 CSS
```

---

## 🚀 本地開發與啟動指南

由於您目前的系統環境尚未安裝 Node.js，請按照以下三個簡單步驟在本地端運行專案：

### 第一步：安裝 Node.js
請前往 [Node.js 官方網站](https://nodejs.org/) 下載並安裝 **LTS（長期維護）版本**。安裝完成後，開啟終端機（PowerShell 或 CMD）執行以下指令確認安裝成功：
```bash
node -v
npm -v
```

### 第二步：安裝專案依賴套件
進入本專案資料夾 `c:\Users\Xin\Desktop\0520`，執行安裝：
```bash
npm install
```

### 第三步：啟動 Vite 開發伺服器
執行啟動指令：
```bash
npm run dev
```
啟動後，終端機會顯示一個本地網址（通常為 `http://localhost:5173`），點擊即可在瀏覽器中開啟極速預覽與操作！

---

## ☁️ 雲端部署指南 (Vercel & Netlify)

本專案已同時為您配置好 **Vercel (`vercel.json`)** 與 **Netlify (`netlify.toml`)** 的專用配置文件，無論您部署到哪個平台，都能獲得完美、流暢的 SPA 運行體驗！

### ⚡ 部署到 Netlify (您的首選)

我們已在根目錄為您建立了 [netlify.toml](file:///c:/Users/Xin/Desktop/0520/netlify.toml)，它會自動告訴 Netlify 如何建立與發布您的專案。

#### 推薦方式 A：連結 GitHub 進行全自動部署 (最推薦)
1. 將本專案資料夾整個上傳至您的 **GitHub 儲存庫**。
2. 登入 [Netlify 官網](https://www.netlify.com/)，點擊 **"Add new site" ➔ "Import an existing project"**。
3. 選擇連結您的 GitHub 帳號，並匯入剛才上傳的專案儲存庫。
4. Netlify 會透過專案根目錄的 `netlify.toml` 自動帶入所有設定：
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. 點擊 **"Deploy site"** 即可！未來您只要 push 代碼，Netlify 就會全自動為您編譯更新。

#### 推薦方式 B：透過網頁拖放進行手動部署 (零代碼部署)
1. 在本地端完成 React 專案編譯（需安裝 Node.js，執行 `npm run build`），此時專案根目錄會產生一個名為 `dist` 的資料夾。
2. 登入 Netlify 官網後，進入 **Sites** 頁面。
3. 將您本地專案目錄中的 **`dist` 資料夾**，直接拖曳到 Netlify 網頁底部的拖放上傳區（Drag and drop your site folder here）。
4. 上傳完成後，數秒內即可立即可用！

---

### 🔺 部署到 Vercel

#### 推薦方式 A：連結 GitHub 自動部署
1. 將本專案資料夾上傳至您的 **GitHub 儲存庫**。
2. 登入 [Vercel 官網](https://vercel.com/)，點擊 **"Add New" ➔ "Project"**。
3. 匯入您的 GitHub 專案儲存庫。
4. Vercel 會自動識別這是一個 Vite 專案，點擊 **"Deploy"** 即可！

#### 推薦方式 B：使用 Vercel CLI 本地部署
1. 在終端機安裝 Vercel CLI：
   ```bash
   npm install -g vercel
   ```
2. 在專案根目錄下執行部署指令：
   ```bash
   vercel
   ```
3. 依據終端機提示操作即可完成即時部署！
