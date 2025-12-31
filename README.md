# 進階待辦事項網頁 (Premium To-Do List Web App)

一個現代化、高效能的待辦事項應用程式，擁有精美的毛玻璃 (Glassmorphism) UI 和安全的 Flask 後端。

![UI 預覽](1.png)

## ✨ 特色

- **精美 UI**：毛玻璃 (Glassmorphism) 設計，搭配動態背景球體和流暢的過場動畫。
- **現代技術棧**：使用 Flask (Python) 和原生 JavaScript (無 jQuery) 建構。
- **RESTful API**：乾淨的 JSON API 架構。
- **安全性**：實作了最佳安全實踐（如安全密鑰管理）。
- **響應式**：針對所有裝置優化的全響應式設計。

## 🛠️ 技術棧

- **後端**：Python 3.13+, Flask, SQLAlchemy
- **前端**：HTML5, CSS3 (Glassmorphism), Vanilla JavaScript
- **管理器**：`uv` (極速的 Python 套件安裝與解析器)

## 🚀 如何執行

本專案使用 `uv` 進行依賴管理。

1. **Clone 儲存庫**（如果你還沒做的話）：

    ```bash
    git clone https://github.com/appfromapexxx/To-Do-List-Web.git
    cd To-Do-List-Web
    ```

2. **執行應用程式**：

    ```bash
    uv run main.py
    ```

    *這將會自動在虛擬環境中安裝所有必要的依賴套件（Flask, SQLAlchemy 等）並啟動伺服器。*

3. **在瀏覽器中開啟**：
    請訪問 [http://127.0.0.1:5000](http://127.0.0.1:5000)

## 📝 API 端點

- `GET /api/todos`: 取得待辦事項列表
- `POST /api/todos/add`: 新增待辦事項 (`{"content": "..."}`)
- `POST /api/todos/<id>/toggle`: 切換完成狀態
- `DELETE /api/todos/<id>/delete`: 刪除待辦事項

## 📄 授權

MIT
