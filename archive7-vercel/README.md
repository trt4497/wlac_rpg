# 天文社 RPG 駭客網站（靜態網頁）

純 HTML / CSS / JS，無需建置。

## 檔案
- index.html：頁面結構
- style.css：樣式
- script.js：流程邏輯（檔案系統 → 通行字串 → 真相頁面）與背景動畫
- assets/signal.jpg：解謎用訊號圖
- vercel.json：Vercel 設定（禁止搜尋引擎收錄）

## 可調整設定（script.js）
- KEY：檔案系統金鑰（目前 CBTENE）
- ACCESS_CODES：通行字串（目前 WELCOME BACK TO THE MOON GATE）
- COOLDOWN：點錯檔案後的冷卻秒數（目前 10）
- POS：桌面檔案位置（百分比）
- STORY：日記頁面（t=標題、p=段落陣列）。最後一頁再按「下一頁」會進入最終謎題
- GROUPS：最終謎題的字符與可旋轉角度（ok）
- assets/signal.jpg：原訊號圖，目前頁面已不使用（改為可互動版本）

## 部署到 Vercel
1. 方法一：安裝 Vercel CLI，在此資料夾執行 `vercel --prod`。
2. 方法二：將此資料夾推上 GitHub，在 Vercel 匯入專案；Framework Preset 選 Other，不需 Build Command，Output Directory 留空。
3. 專案名稱設為 wlacrpg，網址即為 https://wlacrpg.vercel.app/（若名稱已被使用則需另取）。

注意：密碼寫在前端程式碼中，有心人可從原始碼看到，適合課堂遊戲使用。
