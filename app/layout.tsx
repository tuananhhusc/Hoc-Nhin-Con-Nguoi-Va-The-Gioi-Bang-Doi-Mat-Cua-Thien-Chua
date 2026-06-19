import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";

/* ============================================================
   Google Fonts Configuration
   - Playfair Display: Classical serif for headings (trang nghiêm, học thuật)
   - Lora: Elegant serif for body text (trải nghiệm đọc sách thực thụ)
   ============================================================ */

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

/* ============================================================
   SEO Metadata
   ============================================================ */
export const metadata: Metadata = {
  title:
    'Học Nhìn Con Người và Thế Giới Bằng "Đôi Mắt Của Thiên Chúa" — Nghiên Cứu Thần Học',
  description:
    "Phân tích toàn diện về ý nghĩa của việc nhìn bằng ánh mắt Thiên Chúa, từ nền tảng Kinh Thánh, thần học qua các Thông điệp Giáo Hoàng, đến thực hành chiêm niệm tâm linh.",
  keywords: [
    "Công giáo",
    "Thần học",
    "Kinh Thánh",
    "Đôi mắt Thiên Chúa",
    "Deus Caritas Est",
    "Laudato Si",
    "Fratelli Tutti",
    "Chiêm niệm",
    "Lectio Divina",
  ],
  authors: [{ name: "Nghiên cứu Thần học Công giáo" }],
  openGraph: {
    title:
      'Học Nhìn Con Người và Thế Giới Bằng "Đôi Mắt Của Thiên Chúa"',
    description:
      "Nền tảng Thần học, Kinh Thánh và Thực hành Tâm linh về nhãn quan siêu việt của Thiên Chúa.",
    type: "article",
    locale: "vi_VN",
  },
};

/* ============================================================
   Root Layout
   ============================================================ */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${playfair.variable} ${lora.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      {/* Inline script to prevent FOUC (flash of unstyled content) for dark mode */}
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body bg-parchment dark:bg-dark-bg text-charcoal dark:text-dark-text transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
