# Catholic Academic Reading: "Học Nhìn Bằng Đôi Mắt Thiên Chúa"

Một ứng dụng web tĩnh được thiết kế chuyên biệt để mang lại **trải nghiệm đọc dài (Long-form Reading Experience)** cho các bài nghiên cứu thần học và triết học Công giáo. Dự án được xây dựng với sự tập trung tối đa vào tính thẩm mỹ cổ điển, sự thanh lịch, và khả năng tiếp cận (accessibility), giúp độc giả chìm đắm hoàn toàn vào nội dung văn bản.

## ✨ Điểm Nổi Bật (Features)

*   **Trải Nghiệm Đọc Thượng Lưu:** Kết hợp giữa phông chữ có chân cổ điển (Playfair Display & Lora) và bảng màu được thiết kế tỉ mỉ lấy cảm hứng từ giấy da lưu trữ (Parchment), mực xám đá (Stone), viền vàng cổ (Antique Gold) và đỏ Vatican (Crimson).
*   **Hệ Thống Markdown Tùy Chỉnh:** Trình biên dịch Markdown nội bộ mạnh mẽ, tự động parse các thẻ `footnote` thành hệ thống chú thích tương tác (Interactive Footnotes) với hiệu ứng tooltip nổi bằng `framer-motion`.
*   **Mục Lục Động (Table of Contents):** Sidebar tự động trích xuất các thẻ Heading (`<h2>`, `<h3>`) từ Markdown và theo dõi vị trí cuộn trang (Scroll Spy) để làm nổi bật mục đang đọc.
*   **Cụm Công Cụ Đọc Tối Giản (Minimalist Reading Toolbar):**
    *   Thanh tiến trình đọc (Reading Progress Bar) chạy ngang trên cùng màn hình.
    *   Cụm nút điều chỉnh kích cỡ chữ (Font-size adjuster) theo hình viên thuốc (pill shape).
    *   Chuyển đổi giao diện Sáng/Tối (Dark Mode Toggle) tinh tế, khắc phục hoàn toàn lỗi xung đột OS mặc định của Tailwind v4.
    *   Nút cuộn lên đầu trang (Scroll to top) mờ ảo, không gây phân tâm.
*   **Tối Ưu SEO & Hiệu Suất:** 
    *   Hỗ trợ `JSON-LD ScholarlyArticle` Schema để Google nhận diện đây là một bài báo cáo học thuật.
    *   Hoàn toàn là Static Site Generation (SSG), tải trang với tốc độ mili-giây.

## 🚀 Công Nghệ Sử Dụng (Tech Stack)

*   **Core:** [Next.js](https://nextjs.org/) (App Router, phiên bản mới nhất)
*   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
*   **Typography:** Google Fonts (`next/font/google`)
*   **Markdown:** `react-markdown`, `remark-gfm`
*   **Animations:** `framer-motion`
*   **Icons:** `lucide-react`
*   **Ngôn ngữ:** TypeScript

## 🎨 Hệ Thống Thiết Kế (Design System)

Dự án áp dụng một hệ thống Design System riêng biệt, được cấu hình trực tiếp trong `app/globals.css` thông qua biến CSS (CSS Variables) để đảm bảo chuyển đổi Dark/Light mode siêu mượt.

| Tên màu | Biến CSS | Ý nghĩa & Ứng dụng |
| :--- | :--- | :--- |
| **Parchment** | `--parchment` | Màu nền chính. Sáng: Giấy ngà (`#FDFBF7`), Tối: Xám tro (`#1A202C`). |
| **Parchment Warm**| `--parchment-warm`| Nền phụ dành cho Sidebar/Footer. Tạo độ sâu và phân tầng giao diện. |
| **Stone/Charcoal**| `--charcoal` | Màu mực chính. Sáng: Đen nhám sâu (`#0C0A09`), Tối: Trắng xám (`#CBD5E0`). |
| **Muted Text** | `--dark-text-muted` | Màu chữ phụ, dùng cho chú thích, mục lục không kích hoạt (`#44403C`). |
| **Crimson** | `--crimson` | Đỏ Vatican (`#901A1E`), dùng làm màu nhấn chính (Drop cap, Tooltip border).|
| **Antique Gold** | `--gold` | Vàng cổ (`#966F33`), dùng cho link và tương tác nổi bật trên nền sáng. |

## 📁 Cấu Trúc Thư Mục (Folder Structure)

```text
d:/HCNBAMCTC/app/
├── app/
│   ├── globals.css         # Hệ thống Design System & Tailwind v4 Config
│   ├── layout.tsx          # Root layout (Fonts, SEO Metadata, Script Dark Mode)
│   └── page.tsx            # Trang chính (Xử lý đọc Markdown và dàn trang)
├── components/             # Chứa các UI Component tái sử dụng
│   ├── ArticleHeader.tsx   # Tiêu đề bài viết và thông số (Reading time)
│   ├── FootnoteSection.tsx # Khu vực liệt kê chú thích dưới cùng
│   ├── FootnoteTooltip.tsx # Tooltip nổi tương tác cho từng chú thích
│   ├── MarkdownRenderer.tsx# Trình parse nội dung Markdown thành React Components
│   ├── ReadingProgressBar.tsx # Thanh tiến trình đọc (Top)
│   ├── ReadingToolbar.tsx  # Công cụ điều chỉnh cỡ chữ (A+/A-)
│   ├── ScrollToTop.tsx     # Nút cuộn lên đầu trang
│   ├── TableOfContents.tsx # Mục lục động (Sidebar)
│   └── ThemeToggle.tsx     # Nút đổi giao diện Sáng/Tối
├── content/
│   └── article.md          # FILE NỘI DUNG CHÍNH CỦA BÀI VIẾT
├── lib/
│   └── markdown.ts         # Tiện ích trích xuất Heading và Footnote từ văn bản
└── public/                 # Assets tĩnh
```

## ⚙️ Hướng Dẫn Cài Đặt (Installation & Setup)

1. **Cài đặt thư viện:**
   ```bash
   npm install
   ```

2. **Khởi chạy môi trường phát triển (Development):**
   ```bash
   npm run dev
   ```
   *Trang web sẽ chạy tại địa chỉ `http://localhost:3000`.*

3. **Biên dịch sản phẩm tĩnh (Production Build):**
   ```bash
   npm run build
   ```
   *Next.js sẽ compile toàn bộ file `article.md` thành mã HTML tĩnh, tối ưu hóa CSS và sinh ra thư mục `.next` chuẩn bị cho việc deploy.*

4. **Chạy Production Server (Local):**
   ```bash
   npm run start
   ```

## 📝 Cách Cập Nhật Nội Dung Bài Viết

Toàn bộ nội dung của trang web được tách biệt hoàn toàn khỏi logic code. Để cập nhật nội dung bài đọc, bạn chỉ cần:

1. Mở file `content/article.md`.
2. Thay đổi nội dung theo chuẩn Markdown.
3. Để thêm chú thích (Footnote), sử dụng cú pháp: `[^1]` trong bài viết, và định nghĩa nó ở cuối file: `[^1]: Nội dung chú thích...`.
4. Lưu file lại. Nếu đang chạy `npm run dev`, nội dung sẽ tự động cập nhật. Trên môi trường thực tế, cần chạy lại `npm run build` để tái tạo file tĩnh.

---
*Dự án được xây dựng với mục tiêu "Ad Maiorem Dei Gloriam" — Cho vinh danh Chúa hơn.*
