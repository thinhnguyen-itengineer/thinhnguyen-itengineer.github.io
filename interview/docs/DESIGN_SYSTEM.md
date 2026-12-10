# Design System — Agent Hub

Tài liệu tóm tắt các nguyên tắc từ **Apple Design Skill (`dickwu/apple-design-skill`)** và **UI/UX Pro Max (`nextlevelbuilder/ui-ux-pro-max-skill`)** đã áp dụng cho toàn bộ dự án.

## 1. Cấu trúc thư mục đã dọn gọn & chuẩn hóa
```text
codewebkhongkho-ai.netlify.app/
├── index.html                  # Semantic HTML5 shell, không còn comment/link rác HTTrack
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Semantic tokens (Light/Dark, Liquid Glass, 4/8px spacing, typography, motion)
│   │   ├── base.css            # Reset, typography scale, skip-link, focus-visible, reduced-motion
│   │   └── components.css      # Header, Hero, Accordions, Sticky Toolbar, Cards, Drawer, Modals
│   ├── js/
│   │   ├── data.js             # Dữ liệu kho tài nguyên
│   │   ├── processes.js        # Dữ liệu quy trình theo đợt
│   │   └── app.js              # Logic tương tác, tìm kiếm, i18n VI/EN, drawer, canvas vẽ
│   └── vendor/
│       └── lucide.min.js       # Bộ icon vector Lucide đóng gói nội bộ (chạy độc lập offline/online)
└── docs/
    └── DESIGN_SYSTEM.md        # Tài liệu hệ thống thiết kế
```

## 2. Nguyên tắc từ Apple Design Skill (HIG)
- **Kỷ luật 2 lớp & Liquid Glass (`liquid-glass.md`):**
  - *Functional Layer* (sticky header, sticky search/filter toolbar, sticky drawer header, floating draw bar, FAB): dùng vật liệu kính mờ `backdrop-filter: blur(24px) saturate(1.45)`, nền bán trong suốt và đường viền mảnh.
  - *Content Layer* (hero, accordions, thẻ tài nguyên, bảng quy trình): giữ bề mặt đặc sắc nét (`--panel`, `--surface-subtle`), loại bỏ hoàn toàn các mảng màu mờ (blob) gây nhiễu trên card.
- **Tiết chế & Ngân sách màu (`branding.md`, `buttons.md`, `color.md`):**
  - Loại bỏ hiệu ứng viền cầu vồng xoay ở logo và chữ gradient chuyển động lặp ở tiêu đề.
  - Dành màu nhấn chính (`--accent`: `#0066cc` Light / `#4da3ff` Dark) cho hành động chính (Primary CTA), trạng thái đang chọn và vòng focus.
- **Khả năng tiếp cận (`accessibility.md`):**
  - Hỗ trợ đầy đủ `prefers-reduced-motion: reduce`, `prefers-reduced-transparency: reduce` (chuyển sang bề mặt đặc), và `prefers-contrast: more`.
  - Độ tương phản văn bản chính và phụ đạt chuẩn >= 4.5:1 trên cả Light và Dark mode.

## 3. Nguyên tắc từ UI/UX Pro Max
- **Nhịp khoảng cách 4/8px & Bố cục rõ ràng:** Hệ thống `--space-1` đến `--space-10`, thêm khối Hero tóm tắt mục đích trang và số liệu thực (tài nguyên, bộ chuẩn, AI tương thích) ngay đầu trang.
- **Tương tác & Touch Target:** Vùng chạm tối thiểu `36px–40px+` trên mobile, `46px` cho thanh tìm kiếm, phản hồi hover/active ổn định không gây dịch chuyển layout (zero CLS).
- **Typography & Đọc hiểu:** Font `Be Vietnam Pro` tối ưu dấu tiếng Việt kết hợp `JetBrains Mono`, `text-wrap: balance` cho tiêu đề, `tabular-nums` cho số đếm, giới hạn độ rộng dòng đọc (`max-width: 64ch–68ch`).
- **Accessibility & Keyboard UX:** Có Skip-to-content link, `:focus-visible` đồng nhất, phím tắt `/` tìm kiếm, `Esc` đóng modal/drawer, `aria-live="polite"` cho kết quả đếm và toast.
