# ARCHIVE_7 靜態網站

## 部署到 Vercel
1. 將此資料夾內容推送到 GitHub repository。
2. 在 Vercel 選擇 Import Project 並連結該 repository。
3. Framework Preset 選擇 Other，Build Command 留空，Output Directory 設為 `.`。
4. Deploy。

此專案為純 HTML/CSS/JavaScript，無需建置指令。

## 檔案結構
- `index.html`：解鎖入口、檔案列表與訊號附件
- `files/1.html` 至 `files/7.html`：七段獨立故事檔案
- `assets/signal.jpg`：原稿內嵌的訊號圖片

## 通行字串
主頁目前沿用原稿測試模式：任何非空輸入皆可解鎖。若要設定固定通行字串，請編輯 `index.html` 中 `const codes=[];`，填入字串，例如 `const codes=['moon7'];`。

注意：純前端靜態頁面的通行字串只能作為互動門檻，不能保護真正機密內容；檔案網址仍可直接存取。
