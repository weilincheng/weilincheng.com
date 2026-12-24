# weilincheng.com

Wei-Lin Cheng（[@weilincheng](https://x.com/weilincheng)）的個人研究筆記網站。內容以繁體中文為主，並提供英文精華頁 `/en`。

這是靜態網站：沒有後端、資料庫、登入、彈窗或追蹤腳本。

## 本機開發與建置

需要 Node.js 22.23.4 或更新版本。

```bash
npm install
npm run dev
```

開發伺服器預設在 [http://localhost:4321](http://localhost:4321)。

正式建置（含 TypeScript 檢查）：

```bash
npm run build
npm run preview
```

建置結果會輸出到 `dist/`。

## 如何新增 Markdown 筆記

1. 在 `src/content/notes/` 新增一個 `.md` 檔，例如 `src/content/notes/irish-etf-withholding.md`。
2. 檔案開頭使用下列 frontmatter：

```md
---
title: 筆記標題
date: 2026-12-24
category: 愛爾蘭 ETF 與稅務
summary: 一兩句摘要，會出現在筆記列表。
lang: zh-Hant
draft: true
---

正文從這裡開始。
```

3. `category` 建議使用這三個既有分類之一：
   - `愛爾蘭 ETF 與稅務`
   - `全球指數與資產配置`
   - `年輕上班族理財`
4. `lang` 可用 `zh-Hant` 或 `en`。
5. `draft: true` 時不會產生公開頁面。確認內容後改成 `draft: false`，重新建置即可出現在 `/notes` 與 `/notes/[slug]`。
6. 網址 slug 預設取自檔名。

目前筆記列表在沒有已發布文章時，會顯示「筆記整理上架中」。

## 第一次設定 GitHub Pages 與網域

程式合併進 `main` 後，GitHub Actions 會自動建置並部署。第一次仍需在儲存庫與 DNS 做一次性設定。

### 1. 啟用 GitHub Actions 作為 Pages 來源

1. 打開 GitHub 儲存庫 `weilincheng/weilincheng.com`。
2. 進入 **Settings → Pages**。
3. 在 **Build and deployment** 把 **Source** 設成 **GitHub Actions**。
4. 若之後要綁自訂網域，在同一頁的 **Custom domain** 填入 `weilincheng.com` 並儲存。

儲存庫已包含 `public/CNAME`，內容為 `weilincheng.com`。

### 2. 設定 `weilincheng.com` DNS

`weilincheng.com` 是 apex 網域，請在 DNS 供應商設定下列紀錄。

**A 紀錄**（主機 `@`）：

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

**AAAA 紀錄**（主機 `@`，建議一併設定）：

```text
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

若 DNS 供應商支援 **ALIAS / ANAME**，也可以把 `@` 指到 `weilincheng.github.io`。

建議同時設定 `www`：

```text
CNAME  www  weilincheng.github.io
```

DNS 生效後，回到 **Settings → Pages**，確認自訂網域檢查通過，再勾選 **Enforce HTTPS**。憑證簽發有時需要一段時間。

可用下列指令確認：

```bash
dig weilincheng.com +noall +answer -t A
dig weilincheng.com +noall +answer -t AAAA
```

## 網站架構

- `/` 首頁
- `/tools` 對照表、稅負試算器、IBKR 幣別查表
- `/notes` 筆記列表與 `/notes/[slug]`
- `/en` 英文精華頁
- `/about` 關於與免責聲明

部署流程在 `.github/workflows/deploy.yml`，於推送到 `main` 時使用官方 `actions/configure-pages`、`actions/upload-pages-artifact` 與 `actions/deploy-pages`。
