# LuậtSư AI Agent — Chatbot Tư Vấn Pháp Luật Sử Dụng AI Agent

Dự án Chatbot Tư vấn Pháp luật Việt Nam sử dụng kiến trúc **Multi-Agent (ReAct) & Hybrid RAG**, được tổ chức tách biệt rõ ràng giữa **Trang Thuyết Trình** và **2 Giao Diện Chính (Người dùng & Quản trị viên)**.

## Cấu trúc dự án

- `index.html` — **Trang Thuyết Trình Dự Án**: Thiết kế theo phong cách dark-mode glassmorphism hiện đại (8 chương thuyết trình tương tác, 8 lĩnh vực pháp luật, kiến trúc 6 thành phần Agent, mô phỏng 6 bước suy luận, phòng kiểm thử trích dẫn & xuất báo cáo CSV).
- `app.html` — **Giao Diện Chính: Cổng Người Dùng (User Portal)**: Chatbot hỏi đáp pháp luật hiển thị luồng suy luận từng bước của AI Agent (ReAct Trace), trích dẫn điều luật có thể bấm xem nguyên văn, lưu lịch sử hội thoại và nút báo lỗi gửi về Quản trị viên.
- `admin.html` — **Giao Diện Chính: Cổng Quản Trị Viên (Admin Portal)**: Đăng nhập phân quyền (Demo: `admin` / `admin123`), Dashboard KPI thời gian thực, quản lý Kho Văn Bản Luật (CRUD đồng bộ tức thì sang Chatbot), cấu hình AI Agent & Gemini API, kiểm duyệt Nhật ký (Audit Logs) và quản lý Người dùng (RBAC).
- `js/legal-db.js` — Cơ sở dữ liệu pháp luật Việt Nam (8 lĩnh vực) & bộ lưu trữ đồng bộ giữa các cổng.
- `js/agent-engine.js` — Bộ máy suy luận Multi-Agent ReAct + Hybrid RAG (chạy độc lập 100% trên GitHub Pages, tùy chọn kết nối Gemini API).
- `css/styles.css` — Hệ thống giao diện chung.

## Triển khai lên link GitHub Pages mới

1. Tạo một repository mới trên GitHub (ví dụ: `phapluat-agent`).
2. Chạy các lệnh sau trong thư mục dự án:

```bash
git remote add origin https://github.com/dlhchu98-sketch/phapluat-agent.git
git branch -M main
git push -u origin main
```

3. Vào **Settings → Pages → Build and deployment**, chọn Branch `main` / folder `/(root)` → **Save**.
4. Truy cập link GitHub Pages mới của bạn: `https://dlhchu98-sketch.github.io/phapluat-agent/`
