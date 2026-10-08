# TÀI LIỆU PHÂN TÍCH NGHIỆP VỤ (BA) — UI SHELF

| Mục | Nội dung |
|---|---|
| Dự án | UI Shelf — thư viện giao diện ứng dụng sẵn sàng cho AI |
| Mã tài liệu | BA-UISHELF-01 |
| Phiên bản | 1.0 |
| Ngày lập | 07/10/2026 |
| Người lập | Nguyễn Tâm Thành (soạn cùng Claude) |
| Trạng thái | Bản nháp, chờ duyệt |
| Khung tham chiếu | PRD/BA (skill write-spec): vấn đề → mục tiêu → phạm vi → user story → yêu cầu P0/P1/P2 → tiêu chí chấp nhận → rủi ro & câu hỏi mở |

## 1. Tổng quan dự án

### 1.1 Bối cảnh
UI Shelf là một website dạng thư viện (gallery) trưng bày các giao diện ứng dụng hoàn chỉnh. Mỗi giao diện:
- xem trực tiếp được (demo tương tác);
- tải về dưới dạng một dự án Next.js + Tailwind chạy độc lập;
- có kèm file `AI_PROMPT.md` để trợ lý AI (Claude Code, Cursor…) dựng tiếp phần logic thật.

Hiện có 16 giao diện:
- **6 ứng dụng di động (Mobile):** dọn rác tái chế, nha khoa, hẹn hò, công thức nấu ăn, du lịch, tăng cân.
- **10 trang web (Web), 8 trang 3D và 2 trang chuyển động (thêm studio thiết kế):** xưởng gỗ, đền Kyoto, vận tải, đồ ăn nhanh, logistics, nước ngọt, studio sáng tạo, SaaS doanh thu, câu lạc bộ tennis.

### 1.2 Vấn đề cần giải quyết
- Người làm sản phẩm (dev độc lập, startup, freelancer) mất nhiều ngày để có một bộ UI đẹp và đầy đủ màn hình trước khi viết logic.
- Template thông thường chỉ là ảnh tĩnh hoặc code rời rạc, AI khó hiểu để làm tiếp.
- Prompt để AI tạo giao diện đẹp thường viết mơ hồ, kết quả không ổn định.

### 1.3 Mục tiêu (đo được)
| Mã | Mục tiêu | Chỉ số đo | Ngưỡng thành công |
|---|---|---|---|
| G1 | Người dùng tìm được UI phù hợp nhanh | Thời gian từ trang chủ đến trang chi tiết | ≤ 30 giây (tìm kiếm + lọc tag) |
| G2 | Gói tải về chạy ngay | Tỉ lệ zip chạy `npm install && npm run dev` không lỗi | 100% số UI |
| G3 | AI dựng tiếp được từ prompt | Số UI có `AI_PROMPT.md` đầy đủ (stack, cấu trúc, token, luồng, data model, API, quy tắc) | 100% số UI |
| G4 | Tăng trưởng thư viện | Số UI mới mỗi tháng | ≥ 2 UI/tháng |
| G5 | Chuyển đổi gói Pro (khi có thanh toán thật) | Tỉ lệ người đăng nhập nâng cấp Pro | ≥ 3% sau 3 tháng |

### 1.4 Ngoài phạm vi (Non-goals) của phiên bản này
- **Không có backend thật.** Đăng nhập Google và thanh toán Pro chỉ mô phỏng giao diện, trạng thái lưu trong `localStorage`.
- **Không có trang quản trị.** Thêm UI mới bằng mã nguồn (thư mục `apps/<slug>`), không qua giao diện admin.
- **Không sao chép thương hiệu thật.** Mọi UI dùng thương hiệu hư cấu, ảnh tự tạo hoặc có giấy phép.
- **Không hỗ trợ đa ngôn ngữ giao diện gallery** ở bản này (gallery bằng tiếng Anh).

### 1.5 Phạm vi phiên bản hiện tại (v1)
Gallery, trang chi tiết, demo tương tác, tải zip, sao chép prompt (có cổng đăng nhập/Pro mô phỏng), quy trình thêm UI Mobile và Web 3D, triển khai tĩnh trên Vercel.

## 2. Các bên liên quan và chân dung người dùng

| Vai trò | Mô tả | Nhu cầu chính |
|---|---|---|
| Khách xem (chưa đăng nhập) | Dev/designer tìm cảm hứng hoặc UI để bắt đầu dự án | Duyệt, xem demo, tải mã nguồn miễn phí |
| Thành viên Free | Đã đăng nhập Google | Như trên, được mời nâng cấp khi muốn sao chép prompt |
| Thành viên Pro | Trả phí tháng ($9) hoặc năm ($79) | Sao chép AI prompt của mọi UI, nhận UI mới hằng tháng |
| Người phụ trách nội dung (chủ dự án) | Tạo và phát hành UI mới | Quy trình thêm UI nhanh, có kiểm tra tự động, build ra zip |
| Trợ lý AI (Claude Code, Cursor) | "Người dùng" của file `AI_PROMPT.md` | Prompt rõ ràng: cấu trúc file, token, luồng màn hình, API gợi ý |

## 3. Hiện trạng hệ thống

### 3.1 Công nghệ
- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide-react.
- **UI Web:**
  - mỗi trang là một file HTML độc lập trong `public/landing-pages/`;
  - dùng Three.js 0.160–0.169 (importmap), GSAP, `<model-viewer>`.
- **Ảnh minh hoạ:** tạo bằng Gemini, chuyển sang WebP bằng `sharp`.
- **Triển khai:** site tĩnh trên Vercel (`npx vercel --prod`).

### 3.2 Sơ đồ trang
| Đường dẫn | Chức năng |
|---|---|
| `/` | Gallery: hero, 3 bước sử dụng, ô tìm kiếm, chip lọc tag, lưới thẻ UI |
| `/ui/<slug>` | Chi tiết UI: xem trước tương tác, danh sách màn hình, tải zip, sao chép prompt, bảng màu, hướng dẫn dựng bằng AI |
| `/demo/<slug>/<màn-hình>` | Bản demo chạy thật (nội dung của iframe xem trước) |
| `/downloads/<slug>.zip` | Gói mã nguồn, sinh lúc build |
| `/landing-pages/<slug>.html` | Trang web 3D gốc (với UI loại Web) |

### 3.3 Cấu trúc mã nguồn
| Thư mục / file | Vai trò |
|---|---|
| `apps/registry.ts` | Danh sách mọi UI (mới nhất đứng đầu) |
| `apps/types.ts` | Kiểu `AppMeta`, `AppScreen`, `AppUI` |
| `apps/<slug>/app.json` | Tên, tagline, mô tả, platform, tag, màu, danh sách màn hình |
| `apps/<slug>/AI_PROMPT.md` | Đặc tả cho AI, được đóng gói vào zip |
| `apps/<slug>/theme.css` | Token màu `.theme-<slug>` |
| `apps/<slug>/{components,screens,lib}` | Mã UI, sao chép nguyên vào zip |
| `apps/<slug>/public/` | File tĩnh (trang HTML 3D, ảnh) |
| `components/gallery/` | Thành phần riêng của gallery (lưới, xem trước, đăng nhập, giá) |
| `scripts/build-downloads.mjs` | Đóng gói zip, chép ảnh bìa và file tĩnh |
| `.claude/skills/web-3d-scroll/` | Skill dựng web 3D: nguyên lý, mẫu, shader chuyển cảnh, script ảnh Gemini, nhật ký build |

### 3.4 Quy trình build và đóng gói
1. `npm run dev` hoặc `npm run build` chạy trước `scripts/build-downloads.mjs`.
2. Với mỗi `apps/<slug>`, script sinh `public/downloads/<slug>.zip` gồm:
   - mã UI;
   - `app/` (một route cho mỗi màn hình);
   - `globals.css` (Tailwind + token + theme);
   - `package.json`, `tsconfig.json`;
   - `AI_PROMPT.md`, `CLAUDE.md`, `AGENTS.md`, `README.md`.
3. Script chép `cover.*` vào `public/covers/` và `apps/<slug>/public/**` vào `public/`.
4. Next.js sinh tĩnh mọi trang `/ui/<slug>` và `/demo/<slug>/<màn-hình>`.

### 3.5 Danh mục UI hiện có
| UI | Loại | Lĩnh vực | Số màn | Đặc trưng giao diện |
|---|---|---|---|---|
| Lumora | Web | Studio thiết kế & kỹ thuật | 1 | Hero ảnh tràn màn: rê chuột "cọ" để lộ ảnh thứ hai (canvas), màn chờ đếm 000→100, thẻ portfolio đen, số liệu đếm theo cuộn, menu có đồng hồ trực tiếp |
| Baseline | Web | CLB tennis & học viện | 1 | Tạp chí chuyển động không 3D: màn chờ rèm trượt, chữ khổng lồ trồi lên sau mặt nạ, carousel HLV trên chữ ma, hiệu ứng lò xo, menu toàn màn và modal đặt lịch |
| Ascend | Web | SaaS doanh thu | 1 | Landing kính mờ nổi trên Trái Đất WebGL (ngày/đêm, mây, hào quang, điểm vàng), hành tinh bay lên rồi lượn theo cuộn |
| Gravity | Web | Studio sáng tạo | 1 | Trường vật lý ~100 quả cầu kính/nhám, rơi–nảy–xếp trái tim theo cuộn |
| Soda | Web | Đồ uống | 1 | Hero 1 màn, lon 3D nghiêng theo chuột, đổi vị bằng GSAP |
| Tideline | Web | Logistics | 1 | Kể chuyện cuộn, quả cầu chấm, xe nâng container, xe tải 3D |
| Crisp & Co. | Web | Đồ ăn nhanh | 1 | Sân khấu ảnh, 4 kiểu chuyển cảnh, menu + giỏ hàng UI |
| Halyard Freight | Web | Vận tải | 1 | Sân khấu 3D theo chương, chuyển cảnh quét mã vạch, form báo giá |
| Kibori | Web | Xưởng gỗ | 1 | 8 vật thể 3D, chuyển cảnh lửa cháy |
| Kage | Web | Du lịch / đền | 1 | Cuộn điện ảnh, thế giới Three.js, lá cây parallax |
| DentaCare | Mobile | Nha khoa | 24 | Kính mờ (glassmorphism), răng 3D bóng |
| Bulky AI | Mobile | Thể hình | 12 | Đen trắng tối giản, vòng calo, quét bữa ăn AI |
| Luma | Mobile | Hẹn hò | 17 | Ảnh lớn, gradient hồng–tím, vuốt thẻ |
| Plately | Mobile | Nấu ăn | 13 | Phong cách tạp chí ẩm thực, chế độ nấu từng bước |
| Roamly | Mobile | Du lịch | 14 | Biên tập ảnh lớn, lập lịch trình AI |
| EcoCycle | Mobile | Môi trường | 8 | Sáng tối giản, bản đồ, theo dõi xe gom rác |

## 4. Yêu cầu chức năng

Mức ưu tiên:
- **P0:** bắt buộc.
- **P1:** nên có, làm ngay sau.
- **P2:** cân nhắc tương lai.

| Mã | Chức năng | Mô tả | Ưu tiên | Trạng thái |
|---|---|---|---|---|
| FR-01 | Trang gallery | Hero (tagline, mô tả), 3 bước "Chọn UI – Tải mã – Để AI làm tiếp", lưới thẻ UI | P0 | Đã có |
| FR-02 | Tìm kiếm | Lọc tức thì theo tên, tagline, mô tả, tag (không phân biệt hoa thường) | P0 | Đã có |
| FR-03 | Lọc theo tag | Chip "All" + mọi tag, chọn một tag tại một thời điểm, cuộn ngang trên mobile | P0 | Đã có |
| FR-04 | Thẻ UI | Ảnh bìa (`cover.*`) hoặc demo thu nhỏ trong khung điện thoại; tên, số màn hình, platform, tối đa 3 tag; hiệu ứng nổi khi rê chuột | P0 | Đã có |
| FR-05 | Xem trước Mobile | Khung điện thoại 390×844 tự co theo chiều cao, tương tác thật; danh sách màn hình bấm để nhảy, tự tô màn hình đang mở; nút "Restart demo" | P0 | Đã có |
| FR-06 | Xem trước Web | Khung trình duyệt với 3 cỡ Desktop 1440 / Tablet 820 / Mobile 390, nút Reload, "Full page" | P0 | Đã có |
| FR-07 | Tải mã nguồn | Nút "Download code (.zip)", miễn phí, không cần đăng nhập | P0 | Đã có |
| FR-08 | Sao chép AI prompt | Chỉ thành viên Pro. Chưa đăng nhập → modal đăng nhập → modal giá → sao chép | P0 | Đã có (mô phỏng) |
| FR-09 | Đăng nhập Google | Chọn tài khoản (mô phỏng), lưu `localStorage` khoá `uishelf-auth` | P0 (UI) / P1 (thật) | UI xong |
| FR-10 | Bảng giá Pro | Monthly $9, Yearly $79 ("Save 27%"), so sánh Free/Pro, nút nâng cấp | P0 (UI) / P1 (thật) | UI xong |
| FR-11 | Menu người dùng | Avatar, gói hiện tại, nâng cấp, đăng xuất | P0 | Đã có |
| FR-12 | Demo toàn trang | `/demo/<slug>` mở tab mới | P0 | Đã có |
| FR-13 | Thông tin UI | Bảng màu (tên + hex), hướng dẫn "Build it with AI", ghi nguồn (credit + giấy phép) nếu có | P0 | Đã có |
| FR-14 | Gói zip độc lập | Zip chạy được ngay, có `AI_PROMPT.md`, `CLAUDE.md`, `AGENTS.md`, README liệt kê màn hình | P0 | Đã có |
| FR-15 | Quy trình thêm UI | Mobile: sao chép mẫu `apps/luma`. Web 3D: skill `web-3d-scroll` (scaffold, ảnh Gemini, kiểm tra, tự cập nhật skill) | P0 | Đã có |
| FR-16 | Đăng nhập thật | Google OAuth, giữ nguyên hàm `gate(action)` | P1 | Chưa |
| FR-17 | Thanh toán thật | Stripe Checkout + webhook cập nhật gói | P1 | Chưa |
| FR-18 | Lưu UI yêu thích | Trái tim trên thẻ, trang "Đã lưu" | P2 | Chưa |
| FR-19 | Thống kê | Lượt xem, lượt tải, lượt sao chép prompt theo UI | P2 | Chưa |
| FR-20 | Gallery đa ngôn ngữ | Tiếng Việt / English | P2 | Chưa |
| FR-21 | Trang quản trị nội dung | Thêm/sửa UI, tải ảnh bìa qua giao diện | P2 | Chưa |

## 5. User story và tiêu chí chấp nhận

**US-01:** Là khách xem, tôi muốn tìm UI theo từ khoá để nhanh chóng thấy mẫu đúng lĩnh vực.
- Given đang ở trang `/`, When gõ "food", Then lưới chỉ còn các UI có "food" trong tên/tagline/mô tả/tag (Crisp & Co., Plately).
- Given không UI nào khớp, Then hiện dòng "No UI matches your search."

**US-02:** Là khách xem, tôi muốn lọc theo tag để duyệt theo nhóm.
- Given bấm chip "Three.js", Then chỉ còn UI có tag đó, chip được tô đen. Bấm "All" để bỏ lọc.

**US-03:** Là khách xem, tôi muốn bấm thử từng màn hình của app di động ngay trên trang chi tiết.
- Given mở `/ui/dentacare`, When bấm "Book Appointment" trong danh sách, Then iframe chuyển tới màn đó và mục được tô sáng.
- When tự bấm trong demo, Then danh sách tự tô theo màn đang mở (đồng bộ mỗi 400 ms).

**US-04:** Là khách xem, tôi muốn xem trang web ở nhiều kích thước.
- Given mở `/ui/gravity`, When chọn "Tablet", Then iframe hiển thị ở 820×1180 được thu nhỏ vừa khung, không thanh cuộn ngang.

**US-05:** Là khách xem, tôi muốn tải mã nguồn mà không phải đăng ký.
- When bấm "Download code (.zip)", Then trình duyệt tải `<slug>.zip`. Giải nén, chạy `npm install && npm run dev` thì thấy đúng UI.

**US-06:** Là thành viên Free, tôi muốn sao chép AI prompt.
- Given chưa đăng nhập, When bấm "Copy AI prompt", Then hiện modal "Sign in to copy prompts".
- When chọn tài khoản, Then chuyển sang modal giá.
- When nâng cấp, Then prompt được sao chép và hiện thông báo đã sao chép.
- Given đã là Pro, When bấm, Then sao chép ngay.

**US-07:** Là người phụ trách nội dung, tôi muốn thêm một web 3D mới theo quy trình chuẩn.
- Given dùng skill `web-3d-scroll`, Then người dùng được hỏi chọn kiểu chuyển cảnh trước khi dựng.
- Trang qua kiểm tra: 8 cỡ màn hình, console sạch, `tsc`, `build`.
- Skill được cập nhật nhật ký build và bài học.

**US-08:** Là trợ lý AI, tôi cần `AI_PROMPT.md` đủ thông tin để thay dữ liệu giả bằng API thật mà không phá giao diện.
- File có các mục: stack, cấu trúc, token, màn hình và luồng, data model, API gợi ý, quy tắc.

## 6. Quy trình nghiệp vụ

### 6.1 Duyệt và tải
Trang chủ → (tìm kiếm / lọc tag) → bấm thẻ → trang chi tiết → thử demo → tải zip hoặc mở demo toàn trang.

### 6.2 Sao chép prompt (cổng Pro)
Bấm "Copy AI prompt", hệ thống gọi `gate(action)`:
- **Chưa đăng nhập:** modal đăng nhập → chọn tài khoản.
  - Nếu tài khoản đã Pro, sao chép ngay.
  - Nếu chưa, chuyển sang modal giá.
- **Free:** modal giá → chọn Monthly/Yearly → "Upgrade" → sao chép.
- **Pro:** sao chép ngay.

Đóng modal (nút X, Esc, bấm nền) thì huỷ hành động đang chờ.

### 6.3 Thêm UI Mobile
1. Viết đặc tả (xem mẫu ở Phụ lục 13, Kiểu 1–4).
2. Sao chép cấu trúc `apps/luma` sang `apps/<slug>`.
3. Viết các màn hình, `lib/data.ts`, `app.json`, `AI_PROMPT.md`.
4. Thêm dòng vào `apps/registry.ts`.
5. Chạy `npm run build`, rồi bấm qua mọi luồng trên `/demo/<slug>`.

### 6.4 Thêm Web 3D
1. Gọi skill `web-3d-scroll`.
2. Đọc nguyên lý và nhật ký build.
3. Hỏi người dùng chọn chuyển cảnh và mẫu trang (A–E).
4. Chạy `scaffold.mjs`.
5. Tạo ảnh Gemini.
6. Dựng trang.
7. Kiểm tra bằng `resp-harness`, trình duyệt thật, `tsc` và `build`.
8. Ghi `builds.md` và cập nhật `principles.md`.

### 6.5 Phát hành
1. Người phụ trách tự chạy `npx vercel login`.
2. Chạy `npx vercel --prod`.
3. Kiểm tra trang chủ, một trang chi tiết, một file zip trên bản production.

## 7. Yêu cầu phi chức năng

| Mã | Nhóm | Yêu cầu |
|---|---|---|
| NFR-01 | Hiệu năng | **Gallery:** trang chủ LCP ≤ 2,5 s trên 4G; ảnh bìa WebP ~1600×1200, ≤ 300 KB. **Web 3D:** tổng tài nguyên ≤ 3–5 MB; giới hạn devicePixelRatio ≤ 2 (desktop) / 1,5 (mobile); tạm dừng render khi tab ẩn. |
| NFR-02 | Responsive | Không cuộn ngang ở 360–1920 px. Đã kiểm 8 khung: 375×812, 390×844, 430×932, 844×390, 768×1024, 1024×768, 1440×900, 1920×1080. |
| NFR-03 | Khả dụng | Vùng chạm ≥ 44 px, tương phản chữ ≥ 4,5:1, focus nhìn thấy được, `aria-label` cho nút icon, tôn trọng `prefers-reduced-motion`. |
| NFR-04 | Độ bền 3D | Có fallback khi không có WebGL, khi CDN chậm (lưới an toàn 8 s), khi mất context (chờ khôi phục 2 s). Đường LITE cho GPU yếu. Kẹp `dt` và chỉ số cuộn. |
| NFR-05 | Tương thích | Chrome, Edge, Safari, Firefox bản mới nhất; Brave; iOS Safari, Android Chrome. |
| NFR-06 | Đóng gói | Zip build lại giống hệt từng byte (mtime cố định); chạy độc lập, không import mã gallery. |
| NFR-07 | Bảo mật | Không lưu mật khẩu hay thẻ. Khi có backend: OAuth, webhook Stripe có chữ ký, không log dữ liệu nhạy cảm. |
| NFR-08 | Pháp lý / bản quyền | **Thương hiệu:** hư cấu, không dùng logo/ảnh/văn bản của công ty thật. **Asset bên thứ ba:** ghi credit + giấy phép (MIT của ThreeUI); asset chưa rõ giấy phép chỉ hotlink và ghi chú. **Ảnh Gemini:** giữ nguyên dấu ✦. |
| NFR-09 | Mã hoá ký tự | Mọi file UTF-8 không BOM; giao diện tiếng Việt dùng font có bộ ký tự Vietnamese. |

## 8. Mô hình dữ liệu

| Thực thể | Trường | Ý nghĩa |
|---|---|---|
| AppMeta | slug, name, tagline, description | Định danh và nội dung giới thiệu |
| AppMeta | platform | "Mobile" hoặc "Web" (quyết định kiểu xem trước) |
| AppMeta | tags[], colors[{name, hex}] | Lọc và bảng màu |
| AppMeta | frame | Thành phần khung (PhoneFrame hoặc WebFrame) |
| AppMeta | credit? {label, href, license} | Ghi nguồn khi dựa trên mã của bên khác |
| AppMeta | previewPath? | Màn hình hiển thị trên thẻ khi không có ảnh bìa |
| AppScreen | path, title, file, description | Một màn hình ("" là màn đầu) |
| AppUI | meta, Frame, screens{path → component} | Gói UI đăng ký trong registry |
| Auth (client) | user {name, email}, plan free/monthly/yearly | Trạng thái đăng nhập/gói, lưu `localStorage` |

## 9. Quy tắc nghiệp vụ và ràng buộc kỹ thuật
- **BR-01:** Trong `apps/<slug>/` chỉ dùng import tương đối; không import `@/components/gallery` hay `@/apps/...`.
- **BR-02:** Mọi liên kết và `router.push` đi qua `to()` trong `lib/routes.ts`. Khi đóng gói, zip đổi `BASE` thành rỗng.
- **BR-03:** Màu dùng token class (`bg-brand`, `text-ink`, `text-muted`, `border-line`, `bg-brand-soft`), không hard-code.
- **BR-04:** Sheet, modal, toast render bên trong Frame (portal), không `position: fixed` trên trang.
- **BR-05:** UI loại Web là một file HTML độc lập; mọi chữ nằm trong HTML, không nằm trong ảnh hay canvas.
- **BR-06:** Mỗi web 3D mới phải cập nhật skill `web-3d-scroll` (nhật ký build, bài học, sửa template nếu cần).
- **BR-07:** Tải zip luôn miễn phí. Chỉ "Copy AI prompt" là tính năng Pro.

## 10. Rủi ro, giả định, câu hỏi mở

| Loại | Nội dung | Hướng xử lý | Ai trả lời |
|---|---|---|---|
| Rủi ro | Đăng nhập/thanh toán chỉ là mô phỏng; người dùng có thể nhầm là thật | Đã ghi "UI demo / Demo checkout" trong modal; thay bằng OAuth + Stripe trước khi thu phí | Chủ dự án |
| Rủi ro | Prompt Pro nằm trong mã trang (chưa có server) nên vẫn đọc được | Khi có backend: trả prompt qua API có xác thực | Kỹ thuật |
| Rủi ro | Asset Soda hotlink, giấy phép chưa rõ; texture lon có thương hiệu thật | Thay bằng asset tự sở hữu trước khi thương mại hoá | Chủ dự án |
| Rủi ro | Web 3D nặng (kính trong suốt, bóng đổ) có thể giật trên máy yếu; Gravity từng đứng ~45 s lần đầu | Warm shader bằng `compileAsync`, đường LITE, giảm số vật thể | Kỹ thuật |
| Giả định | Người dùng có Node 20+ để chạy zip | Ghi rõ trong README zip | — |
| Câu hỏi mở | Gói Pro có bao gồm quyền dùng thương mại mã nguồn không? | Cần điều khoản sử dụng | Pháp lý |
| Câu hỏi mở | Có mở bán lẻ từng UI không, hay chỉ thuê bao? | Quyết định mô hình giá | Chủ dự án |
| Câu hỏi mở | Có thêm phiên bản tiếng Việt cho gallery và AI_PROMPT không? | Xem FR-20 | Chủ dự án |

## 11. Lộ trình đề xuất
| Giai đoạn | Nội dung | Kết quả |
|---|---|---|
| GĐ1 (hiện tại) | 13 UI, gallery, zip, cổng Pro mô phỏng, skill web 3D | Bản demo hoàn chỉnh, sẵn sàng deploy |
| GĐ2 | Deploy Vercel, Google OAuth, Stripe, API trả prompt có xác thực | Thu phí thật |
| GĐ3 | Lưu yêu thích, thống kê, ≥ 2 UI mới/tháng, ảnh bìa cho mọi UI | Tăng giữ chân |
| GĐ4 | Trang quản trị, gallery tiếng Việt, bán lẻ UI | Mở rộng nội dung và thị trường |

## 12. Viết prompt bằng tiếng Việt — có được không?

**Được.** Claude, ChatGPT và Gemini đều hiểu tiếng Việt tốt. Chất lượng giao diện phụ thuộc vào độ rõ ràng và đầy đủ của prompt, không phụ thuộc ngôn ngữ. Để kết quả ổn định như prompt tiếng Anh, theo các quy tắc sau:

1. **Giữ nguyên thuật ngữ kỹ thuật bằng tiếng Anh:**
   - tên thư viện, API, class CSS, tên file, hằng số, mã màu hex, tên hiệu ứng (burn, melt, ripple…);
   - ví dụ viết "render target", không dịch thành "mục tiêu kết xuất".
2. **Nói rõ ngôn ngữ chữ trên giao diện:** "Toàn bộ chữ hiển thị bằng tiếng Việt" hoặc "bằng tiếng Anh". Nếu không nói, AI có thể trộn hai thứ tiếng.
3. **Chọn font có bộ ký tự tiếng Việt** (lọc "Vietnamese" trên Google Fonts):
   - Nên dùng: Be Vietnam Pro, Inter, Roboto, Montserrat, Lexend, Plus Jakarta Sans, Nunito, Quicksand, Playfair Display, Lora, Noto Sans/Serif.
   - Font thiếu dấu sẽ hiện chữ vỡ hoặc lẫn font hệ thống.
4. **Chừa chỗ cho dấu và độ dài chữ:**
   - Chữ tiếng Việt thường dài hơn tiếng Anh 10–30%.
   - Tiêu đề chữ hoa có dấu (Ấ, Ổ, Ữ) cần `line-height` ≥ 1,15, nếu không dấu bị cắt.
   - Dùng `clamp()` cho cỡ chữ và kiểm tra xuống dòng ở 360 px.
5. **Không dùng tính từ mơ hồ** ("đẹp", "hiện đại", "sang"). Thay bằng số đo: mã màu, cỡ chữ px, bo góc, thời gian animation ms, breakpoint.
6. **Định dạng kiểu Việt Nam:** tiền "18.000đ", ngày "08/10/2026", thứ "Th 3", số thập phân "4,8".
7. **Không yêu cầu chữ bên trong ảnh AI.** Mô hình tạo ảnh thường viết sai dấu tiếng Việt. Mọi chữ phải nằm trong HTML.
   - Prompt tạo ảnh (Gemini) viết bằng tiếng Việt cũng được.
   - Tiếng Anh thường cho kết quả đồng đều hơn khi tạo hàng loạt.
8. **Chia prompt thành mục có đánh số:** sản phẩm, khung, token, màn hình/section, tương tác, dữ liệu giả, nghiệm thu. AI tuân thủ tốt hơn và dễ sửa từng phần.

## 13. Thư viện prompt giao diện (sao chép – dán – render)

### 13.0 Cách dùng
1. **Chọn môi trường và lấy khối chung tương ứng:**
   - **Khối S:** muốn một file HTML độc lập, dán vào Claude.ai (Artifact), ChatGPT Canvas, Gemini Canvas, v0… là xem được ngay.
   - **Khối R:** làm trong repo UI Shelf bằng Claude Code (thêm vào gallery).
2. **Chọn kiểu giao diện** (Kiểu 1–15 bên dưới). Dán theo thứ tự: KHỐI CHUNG → PROMPT KIỂU.
3. **Dán nguyên văn là render được ngay**, vì prompt đã có sẵn thương hiệu mẫu hư cấu, màu, chữ và dữ liệu. Muốn đổi thì sửa các dòng ghi trong "Thay nhanh" ở đầu mỗi kiểu.
4. **Sau khi có kết quả,** dùng các prompt bổ sung ở mục 13.18 (sửa responsive, thêm màn hình, đổi màu, dark mode, ảnh Gemini, kiểm tra).

### 13.1 KHỐI S — Xuất một file HTML độc lập

```text
[KHỐI S — XUẤT MỘT FILE HTML ĐỘC LẬP]
- Trả về DUY NHẤT một file index.html hoàn chỉnh (HTML + CSS + JS trong cùng file), mở bằng trình duyệt là chạy, không cần build, không cần server.
- Thư viện chỉ nạp từ CDN:
  • Tailwind (nếu cần): <script src="https://cdn.tailwindcss.com"></script>
  • Three.js 0.169 qua importmap:
    "three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js"
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/"
  • GSAP 3.12: https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js
  • Icon: SVG inline (nét 1.75px, bo đầu nét), không dùng font icon.
- Font Google Fonts có hỗ trợ tiếng Việt (thêm &subset hoặc dùng font có subset vietnamese).
- Không dùng ảnh ngoài nếu không chắc đường dẫn tồn tại. Thay bằng: gradient, minh hoạ SVG tự vẽ, hoặc khối placeholder có nhãn mô tả ảnh (ví dụ "Ảnh: bát phở bốc khói, ánh sáng ấm").
- Dữ liệu giả gom trong một object DATA ở đầu <script> để dễ thay.
- App nhiều màn hình: điều hướng bằng hash router (#/home, #/order…), nút Back của trình duyệt hoạt động.
- Mọi nút đều có hành động (chuyển màn, mở sheet/modal, toast). Không có nút "chết".
- Không lỗi console. Không thanh cuộn ngang ở mọi độ rộng 360–1920 px.
- Tôn trọng prefers-reduced-motion (tắt animation lớn). Focus nhìn rõ, alt cho ảnh, aria-label cho nút chỉ có icon.
- Trang có 3D/thư viện CDN: đoạn hiện chữ khi cuộn (reveal) viết bằng <script> thường, tách khỏi module CDN, để nếu CDN lỗi chữ vẫn hiện; nạp module bằng await import() trong try/catch; không có WebGL hoặc sau 8s chưa vẽ được thì chuyển sang giao diện tĩnh (html.no-webgl); devicePixelRatio tối đa 2 (desktop) / 1.5 (điện thoại).
- Cuối câu trả lời: liệt kê ngắn những gì đã làm và những chỗ nên thay (màu, chữ, ảnh).
```

### 13.2 KHỐI R — Làm trong repo UI Shelf (Claude Code)

```text
[KHỐI R — LÀM TRONG REPO UI SHELF]
- Repo là gallery Next.js 16 + React 19 + Tailwind 4. Đọc README.md và AGENTS.md trước. Next 16 có thay đổi phá vỡ (route params là Promise) — xem node_modules/next/dist/docs/ khi dùng API lạ.
- Tạo UI mới trong apps/<slug>/:
  • Mobile: theo đúng cấu trúc apps/luma (app sáng) hoặc apps/bulky (app tối): app.json, index.ts, theme.css, AI_PROMPT.md, lib/{routes,data,store}.ts, components/, screens/.
  • Web 3D: dùng skill .claude/skills/web-3d-scroll (chạy scaffold.mjs), trang nằm ở apps/<slug>/public/landing-pages/<slug>.html, platform "Web".
- Chỉ thêm file trong apps/<slug>/ và một dòng import + đưa app lên đầu mảng trong apps/registry.ts. Không sửa app/, components/gallery/, scripts/, app khác.
- Trong apps/<slug>/: chỉ import tương đối; mọi link/router.push qua to() của lib/routes.ts (BASE = "/demo/<slug>"); màu qua token class (bg-brand, text-ink, text-muted, border-line, bg-brand-soft) khai báo ở .theme-<slug> trong theme.css; sheet/modal/toast render trong Frame qua portal, không position: fixed.
- Tailwind 4: modifier important đặt ở cuối (absolute!). Không lồng <button> trong <button>. Kiểm tra icon lucide tồn tại trước khi dùng.
- Sửa file bằng công cụ Write/Edit, UTF-8 không BOM (không dùng Set-Content của PowerShell).
- Viết app.json (slug, name, tagline, description, platform, tags, colors, frame, screens[] theo thứ tự) và AI_PROMPT.md (stack, cấu trúc, token, màn hình & luồng, data model, API gợi ý, quy tắc).
- Nghiệm thu trước khi báo xong (báo kết quả thật):
  1) npx tsc --noEmit và npm run build thành công, log có "✓ downloads/<slug>.zip".
  2) Mở /demo/<slug>, bấm qua mọi luồng: console sạch, không cuộn ngang, chữ đọc được.
  3) /ui/<slug> hiện đủ màn hình; Download và Copy AI prompt hoạt động.
```

### 13.3 Kiểu 1 — App di động tối giản sáng (tiện ích, dịch vụ)
Tham chiếu trong gallery: EcoCycle. Thay nhanh: tên + mô tả sản phẩm (mục 1), mã màu (mục 3), danh sách màn hình (mục 4).

```text
Bạn là senior product designer kiêm front-end engineer. Hãy dựng UI ứng dụng di động hoàn chỉnh, tương tác được, dùng dữ liệu giả.

1. SẢN PHẨM
- Tên: Giặt Nhanh — app đặt lịch lấy và giao đồ giặt tận nhà.
- Người dùng: dân văn phòng 22–40 tuổi ở thành phố, bận rộn.
- Cảm giác: sạch sẽ, đáng tin, nhẹ nhàng. Phong cách: tối giản sáng, nhiều khoảng trắng, thẻ bo tròn, icon nét mảnh.
- Ngôn ngữ giao diện: tiếng Việt.

2. KHUNG VÀ BỐ CỤC
- Thiết kế cho màn 390×844. Desktop: đặt app trong khung điện thoại bo 44px, viền 9px #111, đổ bóng lớn, căn giữa, tự co theo chiều cao cửa sổ. Mobile thật: full màn hình (100dvh).
- Chỉ nội dung trong điện thoại cuộn; trang ngoài không cuộn. Ẩn thanh cuộn nhưng vẫn cuộn được.
- Thanh trạng thái giả cao 44px (9:41, sóng, wifi, pin). Lề ngang 20px.
- Bottom nav 4 tab: Trang chủ (house), Đơn hàng (receipt), Cửa hàng (map-pin), Tài khoản (user). Tab đang chọn: icon + chữ màu brand, chấm 4px phía trên. Chỉ hiện ở 4 màn chính.

3. DESIGN TOKENS
- Brand #0EA5E9, Brand dark #0369A1, Brand soft #E0F2FE, Ink #0F172A, Muted #64748B, Line #E2E8F0, Nền #F8FAFC, Card #FFFFFF, Success #16A34A, Warning #F59E0B, Danger #DC2626.
- Font Be Vietnam Pro 400/500/600/700. Tiêu đề màn 22/700, tiêu đề mục 16/700, thân 14/400 (line-height 1.5), chú thích 12/500.
- Bo góc: card 16px, nút chính 14px, chip 999px. Bóng card: 0 1px 2px rgba(15,23,42,.06), 0 8px 24px -12px rgba(15,23,42,.12).
- Khoảng cách theo lưới 4px (4/8/12/16/20/24/32). Nút chính cao 52px, nền brand, chữ trắng 15/600.

4. MÀN HÌNH (8)
1) Chào mừng: minh hoạ SVG máy giặt với bong bóng bay (animation lơ lửng), tiêu đề "Đồ sạch giao tận cửa", mô tả 1 dòng, nút "Bắt đầu" (chính) và "Tôi đã có tài khoản" (chữ) → Trang chủ.
2) Trang chủ: lời chào "Chào buổi sáng, Minh Anh" + avatar chữ cái; thẻ đơn đang xử lý (mã đơn, trạng thái, thanh tiến trình 4 bước) bấm → Theo dõi; 4 lối tắt tròn (Đặt lấy đồ, Bảng giá, Ưu đãi, Hỗ trợ); lưới dịch vụ 2 cột (Giặt sấy 18.000đ/kg, Giặt hấp 45.000đ/bộ, Giặt giày 60.000đ/đôi, Chăn màn 80.000đ/cái) có icon, giá, nút "+" (toast "Đã thêm"); banner ưu đãi gradient brand → #22D3EE "Giảm 20% đơn đầu".
3) Đặt lịch lấy đồ: chip chọn nhiều dịch vụ; bộ chọn 7 ngày cuộn ngang (Th 2… CN, ngày đang chọn nền brand); 4 khung giờ lưới 2×2 (khung đã kín mờ 40%, không bấm được); thẻ địa chỉ + nút "Đổi" (mở bottom sheet 3 địa chỉ); ô ghi chú; tóm tắt chi phí dự kiến; nút cố định đáy "Xác nhận đặt lịch" → modal thành công (vòng tròn + dấu check vẽ nét bằng stroke-dashoffset) → nút "Theo dõi đơn".
4) Theo dõi đơn: bản đồ SVG giả (khối nhà xám nhạt, đường phố trắng, tuyến đường nét đứt brand), xe máy chạy dọc tuyến (animation 12s lặp), bong bóng ETA "8 phút"; thẻ tài xế (avatar chữ cái, tên, biển số, sao 4,9, nút Gọi/Nhắn → toast); stepper dọc 4 bước Đã nhận đơn → Đang lấy đồ → Đang giặt → Đang giao, bước hiện tại có vòng sóng.
5) Đơn hàng: tab Tất cả / Đang xử lý / Hoàn tất (gạch chân trượt); thẻ đơn (mã, ngày, dịch vụ, kg, giá, badge màu theo trạng thái); skeleton 600ms khi đổi tab; trạng thái rỗng có minh hoạ + nút "Đặt đơn đầu tiên".
6) Bảng giá: accordion từng dịch vụ (đơn giá, thời gian xử lý, lưu ý), mở/đóng mượt 200ms.
7) Cửa hàng gần bạn: ô tìm kiếm; chip lọc (Đang mở, 24h, Có giặt hấp); bản đồ SVG có 5 pin (pin được chọn phóng to + vòng sóng); bottom sheet thẻ cửa hàng (tên, khoảng cách, giờ mở, nút "Chỉ đường" → toast).
8) Tài khoản: avatar, tên, email; thẻ điểm thưởng gradient (1.250 điểm, thanh tới hạng tiếp theo); menu (Địa chỉ, Thanh toán, Thông báo có toggle, Trợ giúp, Điều khoản); nút "Đăng xuất" chữ đỏ → Chào mừng.

5. TƯƠNG TÁC VÀ CHUYỂN ĐỘNG
- Chuyển màn: fade 250ms. Bottom sheet trượt lên 280ms cubic-bezier(.2,.8,.2,1), nền đen 40%, chạm nền hoặc kéo xuống để đóng. Modal: scale .92→1 220ms. Toast: hiện 2,2s ở trên bottom nav.
- Nút nhấn scale .97. Trạng thái: loading (skeleton), rỗng, lỗi (thẻ đỏ nhạt + "Thử lại").

6. DỮ LIỆU GIẢ
- user { ten: "Minh Anh", email: "minhanh@example.com", diem: 1250 }, services[4], orders[6] (đủ 3 trạng thái), stores[5] có toạ độ x,y trên bản đồ, timeSlots[4] ("08:00–10:00"…).
- Tiền "18.000đ", ngày "Th 3, 08/10".

7. NGHIỆM THU
- Đi trọn luồng: Chào mừng → Trang chủ → Đặt lịch → Xác nhận → Theo dõi → Đơn hàng → Tài khoản → Đăng xuất.
- Ở 360px không chữ tràn/chồng; vùng chạm ≥ 44px; tương phản ≥ 4,5:1.
```

### 13.4 Kiểu 2 — App di động kính mờ (glassmorphism) + vật thể 3D bóng
Tham chiếu: DentaCare. Thay nhanh: sản phẩm, bảng màu pastel, danh sách vật thể 3D SVG.

```text
Bạn là senior product designer kiêm front-end engineer. Hãy dựng UI ứng dụng di động cao cấp phong cách kính mờ (glassmorphism) với vật thể 3D bóng vẽ bằng SVG, tương tác đầy đủ, dữ liệu giả.

1. SẢN PHẨM
- Tên: Lumi Spa — đặt lịch chăm sóc da và spa. Người dùng: nữ 22–45 tuổi. Cảm giác: thư giãn, sang, trong trẻo.
- Ngôn ngữ giao diện: tiếng Việt.

2. KHUNG: như app di động 390×844 trong khung điện thoại trên desktop, full màn trên mobile. Bottom nav dạng thanh kính nổi (cách đáy 16px, bo 28px, blur 20px): Trang chủ, Lịch hẹn, Tin nhắn, Hồ sơ.

3. HỆ THIẾT KẾ "KÍNH SƯƠNG"
- Nền: gradient #FDF2F8 → #EEF2FF, thêm 3 đốm màu mờ (blur 80px) #F9A8D4, #C4B5FD, #A5F3FC trôi chậm 20s.
- Thẻ kính: nền rgba(255,255,255,.6), viền 1px rgba(255,255,255,.9), backdrop-filter blur(20px) saturate(1.4), bóng 0 10px 30px -12px rgba(124,58,237,.25), bo 24px.
- Màu: chính #8B5CF6, phụ #EC4899, gradient CTA 135deg #EC4899 → #8B5CF6, chữ #1E1B4B, chữ phụ #6B7280, trạng thái chọn có quầng sáng 0 0 0 4px rgba(139,92,246,.18).
- Font: Lexend (tiêu đề 600), Be Vietnam Pro (thân). Nút và chip dạng pill.
- Vật thể "3D" bằng SVG: dùng radialGradient tạo khối (điểm sáng trên trái, tối dưới phải), vệt highlight trắng mờ, bóng elip mờ dưới chân, nhẹ nhàng nhún lên xuống 4s. Cần: lọ serum, hũ kem, viên đá nóng, chiếc lá, ngôi sao lấp lánh, lịch 3D, khiên bảo vệ, huy hiệu check.

4. MÀN HÌNH (10)
1) Splash: logo giọt nước kính phát sáng + lấp lánh, thanh tải, tự sang Chào mừng sau 2,5s (chạm để bỏ qua).
2) Chào mừng: lọ serum 3D lớn có vòng quỹ đạo phát sáng, tiêu đề "Làn da khoẻ bắt đầu từ hôm nay", nút Google/Apple/Email kính.
3) Khảo sát da (onboarding 3 bước + thanh tiến trình): loại da, vấn đề (chọn nhiều), mục tiêu — thẻ kính có icon 3D, thẻ chọn có viền gradient.
4) Trang chủ: ô tìm kiếm kính, thẻ hero "Liệu trình gợi ý cho bạn", 4 lối tắt, lịch hẹn sắp tới, danh mục liệu trình (lưới icon 3D + giá), chuyên viên nổi bật (cuộn ngang).
5) Chi tiết liệu trình: vật thể 3D lớn, thời lượng, lợi ích (danh sách check), trước/sau (thanh trượt so sánh kéo được), nút "Đặt liệu trình này".
6) Đặt lịch: chọn chi nhánh, ngày (dải ngang), giờ, chuyên viên, ghi chú, tổng tiền → Thanh toán.
7) Thanh toán: chi tiết chi phí, mã giảm giá (nhập "LUMI10" → giảm 10% + toast), ví/thẻ/tiền mặt, nút thanh toán → Đặt thành công (lịch 3D + huy hiệu check, "Thêm vào lịch").
8) Lịch hẹn: tab Sắp tới / Đã xong / Đã huỷ; thẻ timeline; huỷ (bottom sheet chọn lý do) và đổi lịch.
9) Tin nhắn: danh sách + màn chat (bong bóng kính, thẻ lịch hẹn trong chat, "đang nhập…", tự trả lời sau 1,5s).
10) Hồ sơ: avatar, hạng thành viên (thẻ gradient), nhật ký chăm sóc da (vòng điểm 0–100), cài đặt nhóm thành thẻ kính.

5. TƯƠNG TÁC: chuyển màn fade + trượt 12px; thẻ kính nghiêng nhẹ theo con trỏ (tối đa 4°) trên desktop; mọi nút có phản hồi; skeleton dạng kính; trạng thái rỗng ấm áp.
6. NGHIỆM THU: không chữ trắng trên nền sáng thiếu tương phản; blur có fallback nền rgba(255,255,255,.85) khi trình duyệt không hỗ trợ backdrop-filter.
```

### 13.5 Kiểu 3 — App di động tối (dark mode, dữ liệu và biểu đồ)
Tham chiếu: Bulky AI. Thay nhanh: sản phẩm, màu nhấn neon, loại biểu đồ.

```text
Bạn là senior product designer kiêm front-end engineer. Hãy dựng UI app di động giao diện tối, nặng về số liệu và biểu đồ, tương tác đầy đủ, dữ liệu giả.

1. SẢN PHẨM
- Tên: Ví Nhỏ — quản lý chi tiêu cá nhân, đặt ngân sách, mục tiêu tiết kiệm. Người dùng: 20–35 tuổi. Cảm giác: tập trung, công nghệ, có động lực.
- Ngôn ngữ giao diện: tiếng Việt.

2. KHUNG: 390×844 trong khung điện thoại (desktop) / full màn (mobile). Bottom nav 5 mục, giữa là nút tròn nổi gradient "+" (thêm giao dịch).

3. TOKENS (dark first)
- Nền #0B0B0F, card #15151C, card nổi #1E1E27, viền #26262D, chữ #F5F5F7, chữ phụ #8E8E99.
- Nhấn chính lime #C6F432 (chữ trên lime là #0B0B0F), nhấn phụ violet #8B5CF6, thu #22C55E, chi #F43F5E, gradient CTA #8B5CF6 → #C6F432.
- Font: Be Vietnam Pro cho chữ; số dùng font-variant-numeric: tabular-nums. Số tiền lớn 34/700.
- Bo: card 20px, nút 16px. Không dùng bóng đổ; tách lớp bằng màu nền và viền 1px.

4. MÀN HÌNH (9)
1) Splash: logo chữ "ví nhỏ" + đồng xu lime, tự chuyển.
2) Đăng nhập / Đăng ký (một màn có toggle), ô nhập tối, Google/Apple.
3) Thiết lập (4 bước): thu nhập tháng, các hũ chi tiêu (chip), ngân sách mỗi hũ (thanh trượt), mục tiêu tiết kiệm → màn kết quả có vòng phân bổ.
4) Tổng quan: số dư lớn (ẩn/hiện bằng icon mắt), thẻ thu/chi tháng, vòng ngân sách đã dùng (SVG, animation vẽ khi vào), biểu đồ cột 7 ngày, danh sách giao dịch gần đây (icon hũ, tên, giờ, số tiền xanh/đỏ).
5) Thêm giao dịch (bottom sheet toàn màn): bàn phím số tự vẽ, chọn Thu/Chi, chọn hũ (lưới icon), ngày, ghi chú, nút lưu → cập nhật ngay Tổng quan + toast.
6) Báo cáo: toggle Tuần/Tháng/Năm, biểu đồ đường có vùng gradient và đường ngân sách nét đứt, donut theo hũ (chạm lát để xem chi tiết), top 5 khoản chi.
7) Mục tiêu tiết kiệm: thẻ mục tiêu (ảnh placeholder gradient, % hoàn thành, thanh tiến trình, ngày dự kiến), nút nạp thêm (sheet nhập số) → hiệu ứng confetti khi đạt 100%.
8) Thông báo: nhóm Hôm nay / Tuần này, chưa đọc có chấm lime.
9) Cài đặt: hồ sơ, tiền tệ, nhắc nhở (toggle + giờ), khoá ứng dụng, xuất CSV (toast), đăng xuất.

5. BIỂU ĐỒ: vẽ bằng SVG thuần, có trục tối giản, tooltip khi chạm, animation 600ms ease-out khi xuất hiện, tôn trọng reduced motion.
6. DỮ LIỆU GIẢ: 30 giao dịch trong 2 tuần, 6 hũ (Ăn uống, Đi lại, Nhà ở, Mua sắm, Giải trí, Sức khoẻ), 3 mục tiêu. Tiền dạng "1.250.000đ".
7. NGHIỆM THU: không chữ tối trên nền tối; trạng thái thêm giao dịch phản ánh ở mọi màn (dùng một store chung).
```

### 13.6 Kiểu 4 — App di động ảnh lớn kiểu tạp chí (lifestyle, du lịch, ẩm thực)
Tham chiếu: Plately, Roamly, Luma. Thay nhanh: sản phẩm, font serif, mô tả ảnh.

```text
Bạn là senior product designer kiêm front-end engineer. Hãy dựng UI app di động phong cách tạp chí: ảnh lớn tràn viền, tiêu đề serif, chip bo tròn, chi tiết kính mờ. Tương tác đầy đủ, dữ liệu giả.

1. SẢN PHẨM
- Tên: Ghé Quán — khám phá quán ăn ngon quanh bạn, lưu bộ sưu tập, viết đánh giá. Người dùng: người trẻ thành thị thích đi ăn. Cảm giác: ấm, ngon mắt, đáng tin.
- Ngôn ngữ giao diện: tiếng Việt.

2. KHUNG: 390×844 trong khung điện thoại / full màn mobile. Bottom nav: Khám phá, Bản đồ, Đã lưu, Hồ sơ. Màn có ảnh tràn viền nằm dưới thanh trạng thái (chữ trạng thái màu trắng).

3. TOKENS
- Chính #E4572E (cam ớt), phụ #F2A541 (nghệ), xanh tươi #2BA84A, chữ #1F1F1F, chữ phụ #8A8A8A, nền #FBF8F4 (giấy ấm), viền #EEE7DE.
- Tiêu đề: Playfair Display 700 (có hỗ trợ tiếng Việt), thân: Be Vietnam Pro. Tiêu đề hero 32/1.15.
- Ảnh: bo 24px, lớp phủ gradient đen 0→60% ở đáy để đặt chữ trắng. Chi tiết kính: nền rgba(255,255,255,.7) + blur 14px.
- Ảnh: nếu không chắc link ảnh tồn tại, dùng khối gradient ấm (#F2A541 → #E4572E → #7A2E1D) + họa tiết hạt mờ + nhãn mô tả ảnh nhỏ góc dưới. Mỗi khối có biến thể màu khác nhau.

4. MÀN HÌNH (10)
1) Chào mừng: ảnh tràn viền (bàn ăn đông người), tiêu đề serif "Ăn gì hôm nay?", nút Email/Google/Apple.
2) Sở thích: chip món (Phở, Bún, Cơm tấm, Lẩu, Đồ chay, Cà phê…), lưới ảnh vùng miền, mức giá (₫ đến ₫₫₫₫), dị ứng.
3) Khám phá: thanh tìm kiếm, dải danh mục ảnh tròn kiểu story, thẻ "Quán của ngày" lớn, "Đang hot quanh bạn" (cuộn ngang thẻ dọc 3:4), "Mới mở" (danh sách).
4) Tìm kiếm & bộ lọc (modal sheet): gần đây/đang hot, bộ lọc khoảng cách (thanh trượt), giá, đang mở, điểm ≥ 4; nút "Xem 24 quán" cập nhật số trực tiếp.
5) Chi tiết quán: carousel ảnh (chấm chỉ vị trí), tên serif, điểm 4,7 (312 đánh giá), pill thông tin (giờ mở, khoảng cách, mức giá), món nên thử (ảnh vuông + giá), bản đồ mini, đánh giá (sao, ảnh, hữu ích), nút cố định "Chỉ đường" và trái tim lưu.
6) Bản đồ: bản đồ SVG phong cách giấy, pin có ảnh tròn, chọn pin mở thẻ trượt ngang.
7) Viết đánh giá: chọn sao (animation bật), tag cảm nhận, ô chữ, thêm ảnh (placeholder), đăng → toast + quay lại chi tiết.
8) Đã lưu: bộ sưu tập (ảnh ghép 4 ô), tạo bộ sưu tập mới (sheet), trạng thái rỗng.
9) Hồ sơ: ảnh đại diện + huy hiệu sửa, chỉ số (đánh giá, ảnh, người theo dõi), tab bài viết/ảnh, menu, đăng xuất.
10) Thông báo: hoạt động (thích, theo dõi, quán mới) có ảnh nhỏ.

5. TƯƠNG TÁC: ảnh hero co giãn nhẹ khi kéo quá đầu (overscroll), header chuyển từ trong suốt sang nền giấy khi cuộn, thả tim có hiệu ứng nảy, carousel vuốt được bằng chuột và cảm ứng.
6. NGHIỆM THU: chữ trên ảnh luôn đọc được (lớp phủ đủ tối); tiêu đề serif tiếng Việt không bị cắt dấu.
```

### 13.7 Kiểu 5 — Web 3D "Sân khấu + đường ray" (Pattern A: mỗi chương một vật thể 3D)
Tham chiếu: Kibori, Halyard. Thay nhanh: thương hiệu, 5 vật thể, kiểu chuyển cảnh.

```text
Bạn là creative developer chuyên WebGL. Hãy dựng một trang web 3D cuộn điện ảnh (một file HTML, Three.js 0.169 qua importmap), responsive desktop/tablet/mobile.

1. THƯƠNG HIỆU
- Lò Gốm Mộc — xưởng gốm thủ công (thương hiệu hư cấu). Cảm giác: mộc, ấm, tinh tế, có lửa lò nung.
- Ngôn ngữ: tiếng Việt. Font: Playfair Display (tiêu đề, 400 italic + 700), Be Vietnam Pro (thân).
- Tokens: --bg #0E0A07, --ink #F4EDE3, --muted #A8998A, --accent #E8692E (lửa), --line rgba(244,237,227,.12).

2. KIẾN TRÚC (bắt buộc)
- Một WebGLRenderer duy nhất, canvas fixed full màn, phía sau chữ. DPR ≤ 2 (desktop), ≤ 1,5 (mobile). ACESFilmic tone mapping, RoomEnvironment cho phản chiếu (environmentIntensity 0.55).
- #track cao (số chương + 1) × 100vh tạo quãng cuộn. Mỗi chương = một scene riêng render vào render target; một shader chuyển cảnh trộn 2 target. Bước cuộn giữ yên 50% (HOLD = 0.5) rồi mới chuyển cảnh.
- Chữ là HTML overlay: mỗi chương một <section class="chapter" data-transition="burn"> chứa số chương, tiêu đề lớn, đoạn dẫn, 3 thông số. Chữ hiện dần khi chương tới (opacity theo khoảng cách), mất trước khi chương sau tới. Chương chẵn chữ bên trái, chương lẻ bên phải (.right).
- Scene dựng lười: chỉ dựng chương hiện tại và chương kế, warm shader bằng renderer.compileAsync.

3. CHƯƠNG (5) — vật thể dựng thủ tục (không tải model)
0) Intro: chữ "LÒ GỐM MỘC" lớn + bụi đất sét bay (InstancedMesh 600 hạt), vật thể bình gốm xoay chậm.
1) "Bình hoa men lam": LatheGeometry từ 14 điểm biên dạng, men xanh lam #2B4C7E clearcoat 0.6, hoa văn vẽ bằng CanvasTexture.
2) "Bát men rạn": bát Lathe, texture rạn sinh bằng canvas (đường nứt ngẫu nhiên), màu ngà #E9DCC3.
3) "Ấm trà đất nung": thân Lathe + vòi (TubeGeometry theo CatmullRomCurve3) + quai (TorusGeometry nửa vòng) + nắp, màu đất #9C4A2B, roughness 0.8.
4) "Lò nung": khối lò bán cầu + lửa (sprite additive cam, nhấp nháy theo noise), tàn lửa bay lên.
- Mỗi vật thể: xoay chậm, nghiêng theo con trỏ (lerp 0.06), ánh sáng key ấm bên trái + rim lạnh phía sau.

4. CHUYỂN CẢNH (GLSL, chọn theo chương bằng data-transition)
- burn (chương 1, 4): ngưỡng fbm noise quét từ dưới lên, mép cháy phát sáng #FF7A1A dày 0.06, tro đen ngay trước mép.
- ink (chương 2): mực loang từ tâm vật thể (uCenter), mép bằng noise.
- crossfade (chương 3) và mọi chương khi prefers-reduced-motion.

5. FINALE (luồng tài liệu thường, sau #track)
- Header chuyển sang nền đặc (.bar.solid) khi finale chạm header. Canvas mờ dần và ngừng render.
- Lưới 6 sản phẩm (thẻ có khối gradient thay ảnh, tên, giá "1.200.000đ", nút "Đặt làm"), form đặt gốm theo yêu cầu (tên, email, loại sản phẩm, ghi chú) → toast "Đã gửi yêu cầu", footer (địa chỉ hư cấu, giờ mở cửa, "Trang demo — thương hiệu hư cấu").

6. ĐIỀU HƯỚNG: header trong suốt (logo, 5 link chương có data-go cuộn mượt tới chương, nút "Đặt làm"); rail chấm bên phải cho biết chương hiện tại (ẩn trên mobile).

7. RESPONSIVE
- ≤ 900px: vật thể lên nửa trên, chữ xuống nửa dưới, rail ẩn, menu thành nút hamburger.
- Màn thấp (max-height 560px): thu cỡ tiêu đề bằng clamp(…, min(vw, vh), …).

8. ĐỘ BỀN
- Kẹp dt về [0, 0.05], kẹp mọi chỉ số tính từ scroll, step = Math.max(1, …).
- Không có WebGL hoặc CDN lỗi sau 8s → html.no-webgl: ẩn canvas, hiện chữ tĩnh trên nền gradient.
- webglcontextlost: preventDefault, chờ 2s khôi phục rồi mới fallback.
- Tạm dừng khi tab ẩn. Không cuộn ngang.

9. NGHIỆM THU: cuộn hết 5 chương thấy đủ chuyển cảnh, chữ đạt opacity cao nhất ở mỗi chương, console sạch, nav và form hoạt động, ở 375px không tràn ngang.
```

### 13.8 Kiểu 6 — Web 3D "Kể chuyện cuộn" (Pattern B: một thế giới, máy quay di chuyển)
Tham chiếu: Kage. Thay nhanh: địa điểm, các mốc máy quay, lớp parallax.

```text
Bạn là creative developer chuyên WebGL. Hãy dựng một trang kể chuyện cuộn điện ảnh trong một file HTML: các section HTML cuộn bình thường, phía sau là MỘT thế giới Three.js 0.169 duy nhất, máy quay bay theo các mốc khi cuộn, tiền cảnh có lớp parallax.

1. THƯƠNG HIỆU: Nhà Đèn Lồng — trải nghiệm phố cổ ven sông về đêm (hư cấu). Cảm giác: huyền ảo, ấm, chậm rãi. Tiếng Việt.
- Tokens: --bg #07080D, --ink #F6EBDD, --accent #FF8A3D (đèn lồng), --river #0E2A3A. Font: Lora (tiêu đề), Be Vietnam Pro (thân).

2. THẾ GIỚI 3D
- Mặt sông: PlaneGeometry lớn, shader gợn sóng (sin + noise) phản chiếu ánh đèn (vệt sáng dọc dao động).
- Dãy nhà hai bên: khối hộp mái ngói (Shape extrude) màu tối, cửa sổ phát sáng ngẫu nhiên.
- 150 đèn lồng (InstancedMesh hình cầu dẹt + emissive cam/đỏ/vàng), đung đưa nhẹ; 60 đèn hoa đăng trôi trên sông.
- Sương mù FogExp2 #07080D, mật độ 0.035; bầu trời gradient + sao.

3. MÁY QUAY THEO SECTION (5 mốc, nội suy smoothstep giữa các mốc theo tiến độ cuộn)
1) Toàn cảnh trên cao nhìn xuống sông. 2) Hạ thấp lướt dọc mặt nước. 3) Rẽ vào hẻm đèn lồng. 4) Dừng trước bến thả hoa đăng. 5) Ngẩng lên trời đầy đèn trời bay lên.

4. TIỀN CẢNH PARALLAX: 3 lớp SVG bóng mái nhà và cành cây đen ở mép màn hình, trượt với tốc độ 0.2/0.5/0.9 so với cuộn.

5. SECTION HTML (chữ luôn là HTML): mỗi section 120vh, chữ nằm trong thẻ có nền mờ nhẹ, xuất hiện bằng fade + rise + blur (IntersectionObserver, 1.2s).
- Hero "Phố cổ thức dậy khi đèn lên" + nút "Đặt chuyến đêm"; Lịch trình 3 điểm dừng; Trải nghiệm (thả đèn, thuyền, ẩm thực); Bảng giá 3 gói; Form đặt chỗ + footer.

6. HIỆU NĂNG VÀ ĐỘ BỀN: DPR ≤ 1,5 trên mobile; số đèn giảm còn 80 khi màn < 768px; dừng khi tab ẩn; fallback no-webgl (ảnh gradient + chữ); reduced motion: máy quay nhảy mốc không nội suy, tắt đung đưa.

7. NGHIỆM THU: cuộn từ đầu đến cuối máy quay đi mượt qua 5 mốc, chữ không bị canvas che, không cuộn ngang, form gửi → toast.
```

### 13.9 Kiểu 7 — Web 3D "Sân khấu ảnh" (Pattern C: ảnh lớn là nhân vật chính)
Tham chiếu: Crisp & Co. Thay nhanh: thương hiệu, 4 ảnh hero, loại hạt, kiểu chuyển cảnh mỗi chương.

```text
Bạn là creative developer chuyên WebGL. Hãy dựng trang bán hàng đồ uống/đồ ăn dạng "sân khấu ảnh": mỗi chương là một ảnh full-bleed trong Three.js (Ken Burns + parallax), phía trước có hạt 3D và thẻ ảnh bay, chuyển chương bằng shader. Một file HTML, Three.js 0.169.

1. THƯƠNG HIỆU: Sương Coffee — cà phê muối và cà phê trứng (hư cấu). Cảm giác: ấm, đậm, ngon mắt. Tiếng Việt.
- Tokens: --bg #120C08, --ink #FFF4E6, --accent #E9B872 (caramel), --accent-2 #C2410C. Font: Lexend 700 (tiêu đề), Be Vietnam Pro.

2. ẢNH
- Ảnh đặt ở ./assets/: hero-0.webp … hero-4.webp (16:9), card-1…card-6.webp (4:5), menu-1…menu-8.webp (1:1).
- Khi chưa có ảnh (load lỗi): dùng texture gradient vẽ bằng canvas (nâu → caramel + vân hạt) để trang vẫn đẹp; ghi tên ảnh mong muốn lên console một lần.
- Plane ảnh cover-fit theo tỉ lệ màn, toneMapped:false, renderer NoToneMapping (giữ đúng màu ảnh). Ken Burns scale 1.08 → 1 trong mỗi chương; parallax theo con trỏ ±1.5%.

3. CHƯƠNG (5) — mỗi chương: tiêu đề cực lớn, giá "từ 39.000đ", mô tả 1 câu, meta (nóng/lạnh, độ ngọt, thời gian pha)
0) Intro: "SƯƠNG" — hạt cà phê bay (InstancedMesh elip dẹt nâu bóng, 300 hạt).
1) "MUỐI" — cà phê muối: chuyển vào bằng zoom (đấm vào + flash rất nhẹ pow(sin,16)*0.18), hạt muối trắng rơi (sprite additive nhỏ).
2) "TRỨNG" — cà phê trứng: melt (lớp kem chảy từ trên xuống, noise mượt n1*0.3 + pow(n2,3)*0.55), bọt kem tròn.
3) "CỐT DỪA" — ripple (gợn nước/kính từ tâm), mảnh dừa trắng xoay.
4) "Ở NHÀ" — bộ pha phin mang về: iris (vòng tròn bung từ tâm ly), hơi nước bốc (sprite mờ).
- Thẻ ảnh bay: 2–3 thẻ viền kem 10px, xoay ±6°, ở độ sâu z 1–2.5, trôi lên khi cuộn; mobile chỉ 1 thẻ, nhỏ hơn.
- Gradient tối ở đáy ảnh để chữ đọc rõ.

4. FINALE (luồng thường): dải marquee ảnh chi tiết chạy ngang; menu 8 món có bộ lọc (Tất cả/Nóng/Lạnh/Mang về), mỗi món ảnh vuông + giá + nút "Thêm" → số trên nút "Giỏ hàng" ở header tăng + toast (giỏ chỉ là UI); CTA "Đặt ngay" (toast demo); giờ mở cửa, chi nhánh hư cấu, footer.

5. ĐỘ BỀN VÀ HIỆU NĂNG: warm tất cả scene khi rảnh (requestIdleCallback) để ảnh không trống khi cuộn nhanh; ảnh WebP q80, tổng ≤ 3 MB; fallback no-webgl hiện ảnh tĩnh + chữ; reduced motion dùng crossfade; badge/nhãn giá đo bằng px (không em).

6. NGHIỆM THU: cuộn 5 chương thấy đủ 4 kiểu chuyển cảnh, màu ảnh không bị bệt, hạt chuyển động, "Thêm" tăng giỏ, không cuộn ngang ở 375px.
```

### 13.10 Kiểu 8 — Web kể chuyện có điểm nhấn 3D (Pattern D: một canvas, nhiều khung nhìn)
Tham chiếu: Tideline. Thay nhanh: ngành, 3 khung nhìn 3D, timeline.

```text
Bạn là creative developer chuyên WebGL. Hãy dựng trang doanh nghiệp B2B dạng kể chuyện cuộn (nhiều nội dung) có 3 khoảnh khắc 3D, dùng MỘT canvas fixed trong suốt và scissor viewport: mỗi section chừa một hộp .view, vòng lặp render scene tương ứng vào đúng toạ độ hộp đó khi nó đang trên màn hình. Một file HTML, Three.js 0.169.

1. THƯƠNG HIỆU: Mekong Cold — chuỗi lạnh nông sản từ ĐBSCL ra thế giới (hư cấu). Cảm giác: chính xác, đáng tin, hiện đại. Tiếng Việt.
- Tokens: nền tối #05070D chuyển dần sang sáng #F3F4F6 ở nửa sau; nhấn xanh băng #22D3EE, cam tín hiệu #FF6A2B. Font: Montserrat 700/800 (tiêu đề), Inter (thân).

2. KHUNG NHÌN 3D
- globeView (hero): quả cầu chấm (Fibonacci sphere 9.000 điểm, Points, kích thước theo khoảng cách), khí quyển xanh (shader fresnel), viền cam; 6 cung tuyến bay (TubeGeometry theo QuadraticBezier) với chấm sáng chạy; xoay chậm, kéo được.
- reeferView (section sticky 300vh): xe container lạnh chạy qua cánh đồng lúa (InstancedMesh cỏ), cuộn để "tua" quãng đường; đồng hồ nhiệt độ HTML cạnh đó giữ 2–4°C.
- rackView (section sticky 250vh): kho lạnh có giá kệ, pallet thùng xếp dần lên kệ theo tiến độ cuộn, hơi lạnh (sprite) bò dưới sàn.
- Mỗi view: camera riêng, try/catch quanh update+render (lỗi một view không làm chết trang). View chỉ còn một mẩu trên màn thì bỏ qua.
- Đặt tên biến builder khác tên phần tử DOM (tránh trùng như road/road).

3. NỘI DUNG HTML: Hero số liệu (3 chỉ số đếm lên), Hành trình (timeline 5 chặng ngang, chặng hiện tại sáng), Dịch vụ (lưới 4 thẻ), Theo dõi lô hàng (ô nhập mã "MC-2048" → timeline trạng thái giả), Lời chứng thực, Form báo giá (điểm đi, điểm đến, loại hàng, khối lượng), footer.
- .stick (nội dung sticky) đặt z-index cao hơn canvas (sticky tạo stacking context riêng).

4. ĐỘ BỀN: dò GPU yếu (WEBGL_debug_renderer_info chứa SwiftShader/llvmpipe) → chế độ LITE (không MSAA, không bóng, DPR 1, ít điểm hơn); xử lý mất context; fallback no-webgl; tạm dừng khi tab ẩn; tiêu đề hero clamp(40px, min(7vw, 12vh), 112px).

5. NGHIỆM THU: 3 khoảnh khắc 3D hiện đúng chỗ khi cuộn, không khung hình cũ của view khác, chữ sticky nằm trên canvas, form và tra cứu mã hoạt động, không cuộn ngang ở 375px.
```

### 13.11 Kiểu 9 — Web "trường vật lý" theo cuộn (Pattern E: studio, agency, công nghệ)
Tham chiếu: Gravity. Thay nhanh: tên studio, hình xếp (trái tim/logo), bảng màu từng giai đoạn.

```text
Bạn là creative developer chuyên WebGL. Hãy dựng trang một-trang cho studio sáng tạo, nhân vật chính là trường vật lý thời gian thực: khoảng 100 quả cầu bóng (kính + nhám) phía sau toàn trang, hành vi thay đổi theo cuộn. Một file HTML, Three.js 0.169, không thư viện khác.

1. THƯƠNG HIỆU: Nhịp Studio — studio thiết kế số (hư cấu). Cảm giác: vui, tự tin, công nghệ. Chữ giao diện tiếng Việt, tiêu đề lớn có thể tiếng Anh.
- Font: Lexend 800 (tiêu đề), Be Vietnam Pro (thân), JetBrains Mono (nhãn nhỏ viết hoa, letter-spacing .12em).

2. TRẠNG THÁI THEO CUỘN (progress = scrollY / innerHeight)
- 0 → 1: Lơ lửng — cầu trôi quanh vị trí gốc sau hero (lực lò xo nhẹ + nhiễu).
- 1 → 2: Rơi — bật trọng lực, cầu rơi và nảy trên sàn ảo (restitution 0.55), va chạm nhau.
- 2 → 3: Xếp hình — cầu bay về điểm đích lấy mẫu từ hình chữ "N" (logo) bằng rejection sampling hàm ẩn.
- 3 → 4: Bay qua — cầu lao về phía camera rồi vượt qua (fly-through).
- Trộn trạng thái bằng smoothstep giữa các ngưỡng, không nhảy đột ngột.

3. VẬT LÝ (giữ thành một bộ hằng số ở đầu file)
- 110 cầu (60 khi màn < 768px), bán kính 0.18–0.42; va chạm O(n²) với 4 sub-step mỗi khung; damping 0.985; kẹp dt ≤ 1/30.
- Con trỏ đẩy cầu: bán kính 4.4, lực 0.05, ×1.5 khi nhấn chuột, tăng theo tốc độ rê (1 + speed × 3). Cảm ứng hoạt động như con trỏ khi ngón tay chạm; nhấc tay thì đặt con trỏ ra xa.

4. VẬT LIỆU VÀ ÁNH SÁNG
- 22% cầu kính: MeshPhysicalMaterial transmission 1, thickness 0.6, roughness 0.05, ior 1.4. Còn lại nhám: roughness 0.45, clearcoat 0.3.
- Bảng màu đổi theo giai đoạn: tím điện #6D28FF → cam #FF5B1F → xanh mint #2EE6A6. Nền trang là 3 lớp gradient xếp chồng, chuyển bằng opacity (CSS không animate gradient trực tiếp).
- Đèn key có bóng PCFSoft 1024–2048, ánh sáng môi trường RoomEnvironment.
- Trước khi tắt loader: await renderer.compileAsync(scene, camera) để không đứng hình lần đầu; loader giữ ở 92% tới khi xong rồi lên 100%, mờ dần, cầu bay vào.

5. TRANG
- Loader "Đang hiệu chỉnh trọng lực" + %. Header: logo, nav (Dự án, Dịch vụ, Quy trình, Liên hệ), nút "Studio Controls" mở drawer.
- Section: Hero "Ít ồn ào. Nhiều sức hút."; Dịch vụ (3 cột); Quy trình (4 bước); "Và rồi, không trọng lượng." (giai đoạn bay qua); Footer có chữ chạy ngang lớn + 3 cột link + email.
- Drawer Studio Controls (420px desktop, full mobile): 4 bảng màu; chọn → dựng lại toàn bộ scene (dispose hết, forceContextLoss, xoá canvas cũ rồi mount mới). Khi drawer mở khoá cuộn.
- Cuộn mượt không thư viện: chặn wheel (preventDefault) và lerp 0.09; link neo cũng trượt mượt; cảm ứng và bàn phím dùng cuộn gốc.
- Canvas pointer-events:none; section pointer-events:none, khối chữ .pe bật lại để trường vẫn nhận con trỏ.

6. RESPONSIVE VÀ ĐỘ BỀN
- Tiêu đề hero clamp(3.5rem, 7vw, 96px), chỉ nowrap từ 1280px.
- Fallback no-webgl, xử lý mất context (chờ 2s), reduced motion (tắt cuộn mượt và reveal, cầu đứng yên).
- GPU yếu: bỏ kính, tắt bóng, giảm 40% số cầu.

7. NGHIỆM THU: đi qua 4 giai đoạn mượt, cầu xếp ra chữ "N" rõ ràng, đổi bảng màu không rò context, không cuộn ngang ở 375/768/1024/1440.
```

### 13.12 Kiểu 10 — Hero sản phẩm 3D một màn hình (không cuộn)
Tham chiếu: Soda. Thay nhanh: sản phẩm, 3 biến thể màu, vật thể bay xung quanh.

```text
Bạn là creative developer. Hãy dựng một hero sản phẩm 3D toàn màn hình (không cuộn), một file HTML, Three.js 0.169 + GSAP 3.12. Sản phẩm dựng thủ tục (không cần file model).

1. SẢN PHẨM: Sương Sớm — nước hoa (hư cấu), 3 mùi: "Sen Hồ Tây" (hồng #F9A8D4 / nền #3B0A24), "Trà Xanh" (xanh #86EFAC / nền #052E1B), "Hổ Phách" (vàng #FBBF24 / nền #2A1503). Tiếng Việt.
- Font: Playfair Display (tên mùi rất lớn, italic), Be Vietnam Pro.

2. VẬT THỂ 3D
- Chai: LatheGeometry vai vuông bo tròn, MeshPhysicalMaterial transmission 1, thickness 1.2, ior 1.5, roughness 0.05; chất lỏng bên trong là Lathe nhỏ hơn màu theo mùi; nắp kim loại vàng (metalness 1, roughness 0.25).
- Chai nghiêng theo con trỏ (rotY = x × 0.6, rotX = y × 0.25, lerp 0.08), lơ lửng nhẹ.
- 24 cánh hoa (Shape bezier extrude mỏng) bay quanh với parallax ba lớp (trước ×1.6, giữa ×1, sau ×−0.6), bị con trỏ đẩy ra (bán kính 380px quy đổi, lực 80) rồi trôi về.
- Bụi sáng li ti (Points additive) bay lên từ đáy.

3. BỐ CỤC
- Header kính: logo chữ, nav 4 mục, nút "Mua ngay". Trái: tên mùi khổng lồ, mô tả 2 dòng, giá "1.850.000đ / 50ml", nút "Thêm vào giỏ" + "Khám phá". Phải: 3 thẻ chọn mùi (ô màu, tên, nốt hương).
- Nền: gradient radial 3 điểm dùng biến CSS --bg-inner/--bg-mid/--bg-outer.

4. CHUYỂN MÙI (khoá khi đang chuyển — cờ isSwitching)
- GSAP tween biến nền 1s; chai xoay 0→360° với motion blur (CSS filter blur 6px ở đỉnh), đổi màu chất lỏng ở đỉnh vòng quay, rồi 360→720° kết thúc back.out(1.6).
- Cánh hoa co về tâm, đổi màu, rồi bung ra vị trí ngẫu nhiên mới. Chữ tên mùi đổi bằng hiệu ứng chữ trượt lên.

5. RESPONSIVE
- ≤ 900px: xếp dọc (chai trên, chữ dưới, thẻ mùi thành hàng ngang cuộn được), nav thành nút menu, chiều cao 100dvh.
- html, body { overflow: clip } để vật thể tràn mép không gây cuộn ngang.
- Cảm ứng: chạm và kéo thay cho con trỏ.

6. NGHIỆM THU: đổi qua lại cả 3 mùi theo mọi chiều không kẹt; không cuộn; không cuộn ngang ở 375px; reduced motion: đổi mùi bằng crossfade.
```

### 13.13 Kiểu 11 — Landing page SaaS 2D (không 3D)

```text
Bạn là senior product designer kiêm front-end engineer. Hãy dựng landing page SaaS hoàn chỉnh, responsive, một file HTML dùng Tailwind CDN.

1. SẢN PHẨM: Hoá Đơn AI — chụp hoá đơn, AI tự nhập liệu và đối soát cho kế toán SME (hư cấu). Tiếng Việt.
- Tokens: chính #4F46E5, phụ #06B6D4, chữ #0F172A, phụ #64748B, nền #FFFFFF, nền nhạt #F8FAFC, viền #E2E8F0. Font: Be Vietnam Pro.

2. SECTION
1) Header dính: logo, nav (Tính năng, Bảng giá, Khách hàng, FAQ), "Đăng nhập", nút "Dùng thử miễn phí". Cuộn xuống: nền trắng mờ + viền dưới. Mobile: menu trượt.
2) Hero: badge "Mới: đối soát ngân hàng tự động", H1 "Nhập hoá đơn trong 3 giây, không gõ phím", mô tả, 2 nút, dòng tin cậy (4,9★ từ 1.200 doanh nghiệp). Bên phải: mockup dashboard dựng bằng HTML/CSS (bảng hoá đơn, thẻ số liệu, biểu đồ cột SVG) nghiêng 3D nhẹ theo con trỏ.
3) Dải logo khách hàng hư cấu (chữ xám, cuộn vô tận).
4) Tính năng dạng bento grid 6 ô (1 ô lớn có animation quét hoá đơn).
5) Cách hoạt động 3 bước có đường nối.
6) Số liệu (đếm lên khi vào khung nhìn).
7) Bảng giá 3 gói (Miễn phí / Doanh nghiệp 299.000đ / Tập đoàn liên hệ), toggle Tháng/Năm (giảm 20%), gói giữa nổi bật.
8) Lời chứng thực (carousel 3 thẻ).
9) FAQ accordion 6 câu.
10) CTA cuối nền gradient.
11) Footer 4 cột.

3. CHUYỂN ĐỘNG: reveal khi cuộn (fade + rise 16px, stagger 80ms), nút hover nâng 1px, tôn trọng reduced motion.
4. NGHIỆM THU: Lighthouse Accessibility ≥ 95, không cuộn ngang, toggle giá đổi số đúng, form đăng ký email kiểm tra định dạng và hiện toast.
```

### 13.14 Kiểu 12 — Web app dashboard quản trị

```text
Bạn là senior product designer kiêm front-end engineer. Hãy dựng dashboard quản trị (web app) responsive, một file HTML (Tailwind CDN), dữ liệu giả, tương tác đầy đủ.

1. SẢN PHẨM: Kho Vận Admin — quản lý đơn hàng, tồn kho, giao vận cho shop online (hư cấu). Tiếng Việt.
- Tokens light: nền #F8FAFC, card #FFFFFF, viền #E2E8F0, chữ #0F172A, phụ #64748B, chính #2563EB, thành công #16A34A, cảnh báo #D97706, lỗi #DC2626. Dark mode: nền #0B1120, card #111827, viền #1F2937, chữ #E5E7EB. Font: Inter.

2. KHUNG
- Sidebar trái 260px (thu gọn còn 72px chỉ icon, nhớ trạng thái trong localStorage): Tổng quan, Đơn hàng, Sản phẩm, Kho, Vận chuyển, Khách hàng, Báo cáo, Cài đặt.
- Topbar: tìm kiếm toàn cục (Ctrl+K mở command palette), chọn khoảng ngày, chuông thông báo (dropdown), toggle sáng/tối, avatar menu.
- ≤ 1024px: sidebar thành drawer; ≤ 640px: bảng chuyển thành danh sách thẻ.

3. TRANG
- Tổng quan: 4 thẻ KPI (doanh thu, đơn, tỉ lệ hoàn, tồn kho thấp) có sparkline và % so với kỳ trước; biểu đồ đường doanh thu 30 ngày (SVG, tooltip); biểu đồ cột theo kênh; bảng đơn mới nhất; danh sách cảnh báo tồn kho.
- Đơn hàng: bảng 50 dòng (checkbox, mã, khách, ngày, tổng tiền, trạng thái badge, kênh); sắp xếp theo cột, lọc theo trạng thái/kênh, tìm kiếm, phân trang 10/20/50; chọn nhiều → thanh thao tác hàng loạt (In vận đơn, Đổi trạng thái, Xuất CSV); bấm dòng → drawer chi tiết bên phải (thông tin, sản phẩm, lịch sử trạng thái, nút hành động).
- Sản phẩm: lưới/bảng chuyển đổi, form thêm/sửa trong modal có kiểm tra hợp lệ (bắt buộc, số dương, SKU không trùng) và thông báo lỗi dưới ô.
- Trạng thái: skeleton khi tải (400ms giả lập), rỗng, lỗi có nút thử lại; toast cho mọi thao tác.

4. NGHIỆM THU: mọi bộ lọc và sắp xếp hoạt động trên dữ liệu giả; dark mode đổi đúng mọi bề mặt; điều hướng bàn phím được (Tab, Enter, Esc đóng modal/drawer).
```

### 13.15 Kiểu 13 — Marketplace / thư viện template (như chính UI Shelf)

```text
Bạn là senior product designer kiêm front-end engineer. Hãy dựng web marketplace trưng bày template giao diện, một file HTML (Tailwind CDN, hash router), dữ liệu giả, responsive.

1. SẢN PHẨM: Kệ Giao Diện — thư viện UI app và web sẵn sàng cho AI (hư cấu). Tiếng Việt. Tokens: nền #FAFAFA, chữ #18181B, phụ #71717A, viền #E4E4E7, đen #18181B, nhấn #F97316. Font: Plus Jakarta Sans.

2. TRANG CHỦ (#/)
- Header: logo, link "Duyệt", nút "Đăng nhập" (hoặc avatar khi đã đăng nhập).
- Hero: badge "Miễn phí · Không cần đăng ký · Sẵn sàng cho AI", H1 lớn, mô tả, 3 thẻ bước (Chọn UI → Tải mã → Để AI làm tiếp).
- Ô tìm kiếm (lọc tức thì theo tên/mô tả/tag) + chip tag cuộn ngang (Tất cả, Mobile, Web, Đồ ăn, Du lịch, 3D…).
- Lưới thẻ 3/2/1 cột: ảnh bìa (khối gradient theo màu chủ đạo + mock điện thoại vẽ bằng CSS), tên, số màn hình, badge platform, 3 tag; hover nâng 2px + bóng. Ô cuối "Sắp có thêm UI".
- Không có kết quả → dòng thông báo.

3. TRANG CHI TIẾT (#/ui/<slug>)
- Mobile: khung điện thoại 390×844 thu nhỏ vừa chiều cao (mock màn hình bằng CSS), danh sách màn hình bấm để đổi nội dung khung, mục đang chọn tô đen.
- Web: khung trình duyệt (3 chấm màu, thanh địa chỉ) với nút Desktop 1440 / Tablet 820 / Mobile 390, nội dung co theo tỉ lệ.
- Thông tin: badge, tên, tagline, mô tả, nút "Tải mã nguồn (.zip)" (toast "Đã tải demo"), "Sao chép AI prompt", "Xem demo đầy đủ"; bảng màu (ô màu + tên + hex); 3 bước "Dựng bằng AI".

4. CỔNG PRO (chỉ giao diện)
- Bấm "Sao chép AI prompt": chưa đăng nhập → modal đăng nhập Google (danh sách 2 tài khoản giả + "Dùng tài khoản khác", 900ms loading) → modal giá (Tháng 199.000đ / Năm 1.690.000đ "Tiết kiệm 29%", so sánh Free/Pro) → "Nâng cấp" → sao chép vào clipboard + toast.
- Đã Pro → sao chép ngay. Lưu trạng thái trong localStorage (try/catch). Đóng modal bằng X, Esc, bấm nền; mobile modal trượt từ đáy.
- Ghi chú nhỏ trong modal: "Bản demo — không có thanh toán thật".

5. DỮ LIỆU GIẢ: 8 UI (4 Mobile, 4 Web) với slug, tên, tagline, mô tả, tag, màu, danh sách màn hình, nội dung prompt.
6. NGHIỆM THU: tìm kiếm + lọc kết hợp đúng; toàn bộ luồng cổng Pro chạy được cả 3 trạng thái (khách, Free, Pro); không cuộn ngang.
```

### 13.16 Kiểu 14 — Landing SaaS nổi trên một vật thể 3D (hành tinh), cuộn điều khiển
Tham chiếu: Ascend. Thay nhanh: thương hiệu SaaS, vật thể 3D (hành tinh/sản phẩm), các mốc cuộn, nội dung 4 section.

```text
Bạn là creative developer chuyên WebGL. Hãy dựng landing page SaaS cao cấp, một file HTML: 4 section kính mờ cuộn bình thường phía trên MỘT hành tinh 3D cố định toàn màn hình. Cuộn trang điều khiển hành tinh: từ to và nằm thấp dưới hero, thu nhỏ, lượn trái rồi phải, dừng sau phần CTA, vừa đi vừa xoay. Three.js 0.169 qua importmap + Lenis 1.3 (cuộn mượt). Hành tinh dựng thủ tục, không cần file model.

1. THƯƠNG HIỆU: Mạch Số — nền tảng tự động hoá bán hàng cho SME (hư cấu). Cảm giác: không gian sâu, chính xác, tham vọng. Chữ trên trang: tiếng Việt.
- Tokens: --bg #04060f, --ink #f3f6ff, --muted #9aa6c4, --muted-2 #6b7796, --accent #5df0a8, --accent-2 #2fd38a, --accent-ink #032018, --glass rgba(12,18,38,.55), --glass-2 rgba(16,24,48,.65), --line rgba(150,175,230,.12), --line-strong rgba(150,175,230,.22), --radius 18px, --radius-lg 26px, --maxw 1180px. Font: Be Vietnam Pro 400–800.
- Nút: pill; chính = gradient accent → accent-2, chữ accent-ink, bóng xanh mint; viền = nền rgba(255,255,255,.04) + blur 10px.

2. HÀNH TINH (canvas fixed, pointer-events:none, z-index 0; nội dung z-index 1)
- Cầu SphereGeometry(1.95, 128, 128). Shader tự viết (ShaderMaterial):
  • lục địa/đại dương bằng fbm simplex noise 3D (ngưỡng 0.05);
  • đại dương xanh sâu #0a2a6b có ánh lấp lánh (specular pow 140) và dòng chảy noise chậm;
  • lục địa xanh rêu → nâu theo noise, có bóng địa hình;
  • phía đêm (dot(normal, sunDir) < 0) tối còn 8% và hiện đèn thành phố (noise tần số cao, màu #ffcf7a) chỉ trên lục địa;
  • viền rim #c1faff mũ 2.4.
- 3 lớp mây (cầu bán kính ×1.005, ×1.03, ×1.075; độ mờ 0.6/0.5/0.5; quay 0.06/0.14/0.1 rad/s) alpha theo noise, mỏng dần phía đêm.
- Hào quang: plane billboard cộng sáng (additive) màu #3a6cff, cường độ 3.35, bán kính ×2.3, alpha pow(1-d, 2.2), nằm cùng pass với hành tinh để bị hành tinh che phần giữa.
- 1.400 sao trên cầu bán kính 90 (nhấp nháy), 320 hạt bụi quanh camera, 60 điểm "radar" vàng #ffd27a trên lục địa (lõi + vòng sóng lan ra lặp lại).
- Nền: #040a1e tối dần ra mép + vệt "lửa" xanh mờ ở 2 góc chéo (flame 0.15). Bloom nhẹ (UnrealBloomPass 0.5, 0.6, 0) cho điểm vàng và sao.
- Camera PerspectiveCamera(40) tại z=8. Hành tinh nghiêng trục 0.37 rad.

3. CHOREOGRAPHY THEO CUỘN (p = scrollY / (scrollHeight − innerHeight))
- Mốc vị trí x: [0→0, 0.32→−3.1, 0.64→3.2, 1→0] × sideScale (= clamp(innerWidth/1200, 0.5, 1)).
- Mốc y: [0→−4.5, 0.32→0.55, 0.64→0.45, 1→0.15]. Mốc tỉ lệ: [0→2.15, 0.32→1.0, 0.64→0.92, 1→1.12].
- Nội suy smoothstep giữa các mốc; mỗi khung damp: curP += (p − curP)·min(1, dt·4.5); vị trí/tỉ lệ damp với min(1, dt·3.2).
- Xoay: rotation.y = 2.07 + t·0.03 + curP·π·1.6.
- Lần đầu: hành tinh bay lên từ y −6.5 trong 1.9s (ease 1−(1−t)³) sau khi sẵn sàng.

4. NỘI DUNG
- Hero (min-height 100vh, lớp phủ tối chỉ ở phía trên): nav (logo ▲ Mạch Số, 4 link, nút "Đăng ký"), H1 "Tăng trưởng thông minh,<br>không <em>vất vả</em>" (em: chữ gradient mint), mô tả, 2 nút ("Dùng thử miễn phí" + mũi tên, "Đặt lịch tư vấn"), hàng 6 logo khách hàng hư cấu. Khối chữ dịch lên −10vh (bỏ dịch khi màn ngang thấp ≤ 520px).
- Tính năng: tiêu đề giữa + lưới 3×2 thẻ kính (icon SVG nét 1.6 trong ô 46px viền mint, tiêu đề 19px, mô tả 15px), hover nâng 4px + quầng mint góc trái.
- Showcase: trái là chữ + nút; phải là dashboard kính "Pipeline · Q3" có chấm "Live" nhấp nháy, 7 cột (62/88/47/95/71/80/58%) mọc lên lần lượt 90ms, 4 thanh tiến độ (90/72/48/34%). Dưới là 4 ô số liệu chữ gradient trắng → mint.
- CTA: thẻ kính lớn có quầng mint phía trên, 2 nút (mailto). Footer: logo + câu mô tả, 3 cột link, dòng bản quyền năm hiện tại.
- Reveal: [data-reveal] mờ + dịch 26px → hiện, trễ theo --rd từng phần tử (60/180/300/420ms ở hero, thẻ ×90ms, số liệu ×80ms).

5. RESPONSIVE: ≤980 lưới 2 cột, showcase 1 cột căn giữa; ≤720 ẩn link nav; ≤560 lưới 1 cột, nút hero full width; ≤380 số liệu 1 cột.
6. ĐỘ BỀN: reveal bằng script thường (không phụ thuộc module); fallback no-webgl hiện nền quầng xanh tĩnh; mất context chờ 2s; DPR ≤ 2/1.5; compile shader trước khi bay lên; reduced motion: không Lenis, không reveal, không animation cột, không bay lên.
7. NGHIỆM THU: cuộn từ đầu tới cuối thấy hành tinh bay lên, thu nhỏ, lượn trái → phải rồi về giữa; chữ luôn đọc rõ trên hành tinh; không cuộn ngang ở 375/768/1440; console sạch.
```

### 13.17 Kiểu 15 — Landing tạp chí chuyển động, không 3D (CLB, dịch vụ, sự kiện)
Tham chiếu: Baseline. Thay nhanh: thương hiệu, ảnh, các section, nội dung carousel.

```text
Bạn là creative front-end developer. Hãy dựng landing page phong cách tạp chí, tự tin, nhiều chuyển động nhưng KHÔNG dùng 3D, một file HTML. Thư viện duy nhất: Lenis 1.1 (cuộn mượt) qua importmap "lenis": "https://cdn.jsdelivr.net/npm/lenis@1.1.18/+esm". Mọi chuyển động lò xo tự viết (spring tension/friction kiểu react-spring, mass 1, bước 240Hz trong một vòng rAF chung với lenis.raf) + CSS transition cho chữ.

1. THƯƠNG HIỆU: Nhịp Sân — câu lạc bộ cầu lông & học viện (hư cấu). Chữ trên trang: tiếng Việt. Font: Be Vietnam Pro 400/500 (thay Onest vì cần dấu tiếng Việt).
- Tokens: --background #ffffff, --ink #0a0a0a, --brand #2563c9, --brand-deep #0f2f63, --brand-light #5790e6, --accent-teal #0b6e97, --surface #f4f4f4, --ink-soft #717784, --ghost #d7dae1, --hairline #e6e8ec; bo --radius-card 1.5rem, --radius-card-lg 2rem, pill 62.5rem.
- Lưới rem co giãn: html font-size 16px; @media ≤1920 .833333vw, ≤1440 1.111111vw, ≤1024 1.5625vw, ≤640 4.444444vw; trên 1920 dùng JS phóng to (hệ số 0.6666). Gần như mọi kích thước dùng rem.
- Trang có lề mỏng 0.5rem (≥640: 0.75rem) để các section tối bo góc như những tấm thẻ trên nền trắng.

2. MÀN CHỜ: rèm navy toàn màn (z 200), logo + chữ "NHỊP SÂN" (lò xo nổi lên), thanh tiến độ 10rem cao 1px chạy đầy trong 1280ms (easeInOutCubic). Hiện tối thiểu 1400ms sau sự kiện load, tối đa 2600ms; rồi rèm trượt lên −105% trong 850ms. Lúc rèm đi mới cho chữ hero chạy và mở khoá cuộn.

3. SECTION
- Hero navy bo 2rem, cao calc(100svh − 1rem), ảnh nền parallax (lớp cao 132%, dịch 0 → 12% theo cuộn) + lớp phủ gradient navy. Header trong hero: 2 link trái (ẩn <1024), logo giữa (chữ hoa, giãn 0.2em), phải là "Đặt lịch tham quan" + nút burger tròn kính mờ.
  • H1 khổng lồ "LÀM CHỦ SÂN ĐẤU" một dòng, trồi lên từng chữ từ sau mặt nạ (translateY 115% → 0, cách nhau 140ms, 1100ms, easeOutExpo). Cỡ chữ = min(12.5vw, (100vw − lề) / độ-rộng-em-đo-thực-tế) để không bao giờ bị cắt chữ cuối.
  • Góc dưới: tagline 2 dòng; thẻ kính "9K+ hội viên" có 4 chấm màu chồng nhau; carousel 3 sản phẩm tự chạy 3800ms (đổi thẻ bằng lò xo mờ-trượt-thu nhỏ) + chấm điều hướng.
- Tin cậy: huy hiệu tròn "100%", thẻ "#01", 2 hàng chữ "ma" khổng lồ 8.2vw (một chữ màu đậm, còn lại xám nhạt; khoảng cách tối thiểu .25em; trượt ngang ngược chiều nhau theo cuộn), ở giữa là thẻ ảnh HLV xoay 6°; nút trước/sau + chấm đổi HLV, mỗi lần đổi chữ ma chạy lại và ảnh mờ chéo.
- Chương trình: 4 hàng đánh số có mũi tên trượt sang 8px khi rê chuột.
- Sân tập: section trắng bo góc chồng lên section trên (margin-top −2.5rem), tiêu đề 3 dòng, đoạn văn hiện từng chữ, 2 thẻ ảnh 3:4 so le (thẻ 2 cao hơn 2rem), rê chuột phóng 1.03.
- Số liệu (navy): 4 ô số lớn hiện lần lượt 110ms. Cảm nhận: 3 thẻ trích dẫn nâng lên 8px khi rê. Footer navy: CTA "Sẵn sàng ra sân?" + nút trắng, 4 cột, dòng bản quyền.
- Menu toàn màn (navy, 4 link cỡ 3–4.5rem trồi lần lượt 120 + i×70ms) và modal đặt lịch (form tên/email/nhu cầu; gửi chỉ là UI: "Đang gửi…" rồi "Đã nhận yêu cầu", không gọi mạng). Mở overlay thì khoá cuộn (lenis.stop + html overflow hidden), Esc đóng, trả focus về nút đã mở.

4. QUY TẮC KỸ THUẬT
- Mỗi phần tử chỉ một "chủ" transform: vỏ ngoài giữ xoay/căn giữa/parallax, lớp giữa nhận lò xo khi vào khung nhìn, lớp trong nhận lò xo hover.
- Hiệu ứng hover tắt khi màn ≤ 768px. prefers-reduced-motion: màn chờ 200ms, không parallax, lò xo nhảy thẳng tới đích.
- Toàn bộ code trong một <script> thường, nạp Lenis bằng import('lenis') trong try/catch → nếu CDN lỗi trang vẫn hiện chữ và cuộn bình thường.
- Ảnh hero tải sớm (fetchpriority high), còn lại lazy.
- Biến thể "cọ chuột": hero có 2 ảnh cùng bố cục; ảnh 1 luôn hiện, ảnh 2 được canvas vẽ theo vệt chuột (cọ tròn bán kính 143px, gradient 1 → .82 → 0, vệt mờ dần 1.6% mỗi khung, xoá sạch sau 120 khung đứng yên; tắt khi reduced motion). Chữ khổng lồ trang trí đặt min(13rem, 24vw) để không bị cắt trên điện thoại.

5. NGHIỆM THU: không cuộn ngang ở 360/768/1440/2560; tiêu đề hero không bị cắt; chữ ma không dính nhau ở 360px với mọi slide; menu, modal, Esc, khoá cuộn và carousel đều chạy; console sạch.
```

### 13.18 Prompt bổ sung (dùng sau khi đã có giao diện)

**A. Sửa responsive cho đủ màn hình**
```text
Kiểm tra và sửa responsive cho trang/app hiện tại ở 8 khung: 375×812, 390×844, 430×932, 844×390 (điện thoại xoay ngang), 768×1024, 1024×768, 1440×900, 1920×1080.
Yêu cầu: không cuộn ngang (document.documentElement.scrollWidth === clientWidth); không chữ chồng chữ hay bị cắt; tiêu đề dùng clamp(min, vw/vh, max) và line-height ≥ 1.15; nav thành nút menu ≤ 900px; 100dvh thay 100vh trên mobile; vật thể trang trí tràn mép thì đặt html, body { overflow: clip }; màn thấp (max-height 560px) giảm cỡ chữ và khoảng cách.
Giữ nguyên thiết kế desktop. Liệt kê từng thay đổi và khung hình mà nó sửa.
```

**B. Thêm màn hình / section mới**
```text
Thêm màn hình "[tên màn]" vào app hiện tại, đúng hệ thiết kế đang có (token màu, font, bo góc, khoảng cách, thành phần dùng lại). Nội dung: [liệt kê khối nội dung]. Luồng: vào từ [màn A] qua [nút], ra tới [màn B]. Có trạng thái loading, rỗng, lỗi. Cập nhật điều hướng và danh sách màn hình. Không thay đổi các màn khác.
```

**C. Đổi thương hiệu / bảng màu**
```text
Đổi thương hiệu của giao diện hiện tại thành "[tên mới]", lĩnh vực "[lĩnh vực]". Bảng màu mới: chính [#hex], đậm [#hex], nhạt [#hex], chữ [#hex], chữ phụ [#hex], viền [#hex]. Font mới: [font có hỗ trợ tiếng Việt]. Chỉ thay qua token/biến CSS, không sửa từng chỗ; giữ tương phản chữ ≥ 4.5:1 (báo lại cặp màu nào phải chỉnh). Đổi toàn bộ chữ, dữ liệu giả và minh hoạ cho hợp lĩnh vực mới.
```

**D. Thêm dark mode**
```text
Thêm chế độ tối cho giao diện hiện tại: định nghĩa lại token dưới @media (prefers-color-scheme: dark) và thuộc tính data-theme="dark" (nút chuyển ở header/hồ sơ, nhớ lựa chọn trong localStorage có try/catch). Bề mặt: nền #0B0B0F, card #15151C, nổi #1E1E27, viền #26262D, chữ #F5F5F7, phụ #8E8E99; màu nhấn giữ nguyên nhưng kiểm tra tương phản. Ảnh và minh hoạ giảm sáng 8%. Không còn chữ tối trên nền tối ở bất kỳ màn nào.
```

**E. Tạo ảnh bằng Gemini cho web/app**
```text
Tạo một ảnh mới, riêng biệt, tỉ lệ [16:9 | 4:5 | 1:1].
Phong cách chung (giữ giống nhau cho cả bộ ảnh): ảnh chụp quảng cáo [lĩnh vực], nền [màu/chất liệu tối], ánh sáng ấm từ bên trái với viền sáng mạnh, ống kính 85mm xoá phông, màu giàu nhưng tự nhiên, độ chi tiết cao. Tuyệt đối không có chữ, logo, nhãn hiệu, bao bì có thương hiệu.
Nội dung: [mô tả chủ thể]. Bố cục: chủ thể nằm [giữa-phải], nửa [trái] thoáng và tối để đặt chữ, 1/3 dưới tối dần gần như đen.
```
Ghi chú: có thể viết bằng tiếng Việt. Muốn bộ ảnh đồng đều thì dùng tiếng Anh và lặp lại nguyên đoạn "phong cách chung" cho mọi ảnh. Ảnh từ ứng dụng Gemini có dấu ✦ ở góc phải dưới, hãy giữ nguyên dấu này.

**F. Chọn hiệu ứng chuyển cảnh cho web 3D**
| Tên | Người xem thấy gì | Hợp với |
|---|---|---|
| burn | Lửa cháy quét từ dưới lên, mép phát sáng | Thủ công, BBQ, rượu, gốm |
| scan | Tia quét mã vạch ngang màn | Logistics, công nghệ, kho vận |
| ink | Mực loang từ tâm vật thể | Nghệ thuật, trà, thư pháp, thời trang |
| melt | Lớp sốt/kem chảy từ trên xuống | Đồ ăn, đồ ngọt, mỹ phẩm dạng kem |
| iris | Vòng tròn bung ra từ tâm | Đồ uống, sự kiện, giới thiệu sản phẩm |
| ripple | Gợn nước/kính lan từ tâm | Spa, nước, salad, du lịch biển |
| zoom | Đấm vào kèm nhoè tâm và loé sáng nhẹ | Thể thao, game, đồ ăn nhanh, ra mắt |
| blinds | Rèm lá sách lật | Kiến trúc, nội thất, thời trang |
| pixel | Vỡ điểm ảnh rồi ghép lại | Game, công nghệ, retro |
| crossfade | Mờ chồng nhẹ nhàng | Mọi trang, chế độ giảm chuyển động |

```text
Dùng các kiểu chuyển cảnh sau cho từng chương: chương 1 = [zoom], chương 2 = [melt], chương 3 = [ripple], chương 4 = [iris]. Mỗi chương khai báo data-transition="<tên>", tâm hiệu ứng (uCenter) đặt vào vật thể chính. Khi prefers-reduced-motion thì mọi chương dùng crossfade.
```

**G. Kiểm tra và nghiệm thu (QA)**
```text
Đóng vai QA. Kiểm tra giao diện hiện tại và báo cáo dạng bảng (Mức độ | Vị trí | Mô tả | Cách tái hiện | Đề xuất sửa):
1) Bấm qua mọi luồng; nút nào không phản hồi?
2) Console có lỗi/cảnh báo không? Có request 404 không?
3) 8 khung responsive (như prompt A): có cuộn ngang, chữ chồng, chữ bị cắt dấu không?
4) Khả dụng: tương phản, focus, aria-label, vùng chạm ≥ 44px, điều hướng bàn phím.
5) Hiệu năng: thời gian tải, FPS khi cuộn trang 3D, kích thước ảnh.
6) Chế độ giảm chuyển động và khi không có WebGL.
Sau khi báo cáo, sửa các lỗi mức Cao và Trung bình rồi kiểm tra lại.
```

**H. Nối backend thật (dùng với zip tải từ UI Shelf)**
```text
Đọc AI_PROMPT.md và làm theo. Thay dữ liệu giả trong lib/data.ts bằng API thật tại [URL gốc API], xác thực bằng [JWT | session | OAuth Google]. Viết fetcher có kiểu (TypeScript), thêm trạng thái loading/rỗng/lỗi đúng phong cách hiện có, không đổi giao diện. Hỏi tôi trước khi tự đặt ra endpoint, nhà cung cấp bản đồ, thanh toán hay lưu trữ.
```

## 14. Danh sách kiểm tra nghiệm thu UI (áp dụng cho mọi kiểu)
- [ ] Mọi nút có hành động. Luồng chính đi trọn vẹn.
- [ ] Console không lỗi, không 404.
- [ ] Không cuộn ngang ở 8 khung hình chuẩn. Chữ không chồng, không cắt dấu.
- [ ] Tương phản ≥ 4,5:1, focus nhìn thấy, vùng chạm ≥ 44 px, có aria-label.
- [ ] prefers-reduced-motion được tôn trọng. Web 3D có fallback no-webgl và xử lý mất context.
- [ ] Chữ hiển thị nằm trong HTML, không trong ảnh. Font hỗ trợ tiếng Việt.
- [ ] Thương hiệu hư cấu, không logo hay ảnh của công ty thật. Ảnh Gemini giữ dấu ✦.
- [ ] (Repo) `npx tsc --noEmit` và `npm run build` thành công, zip được tạo, `/ui/<slug>` và `/demo/<slug>` hoạt động.

## 15. Thuật ngữ
| Thuật ngữ | Giải thích |
|---|---|
| Slug | Mã định danh ngắn của UI trong URL, ví dụ `gravity` |
| Frame | Khung bao mọi màn hình (khung điện thoại hoặc khung web) |
| Token | Biến màu/kiểu dùng chung (`--brand`, `bg-brand`…) |
| Render target | Ảnh trung gian mà Three.js vẽ một scene vào, để shader chuyển cảnh trộn hai cảnh |
| Scissor viewport | Kỹ thuật vẽ nhiều cảnh 3D vào các vùng chữ nhật khác nhau của cùng một canvas |
| Fallback no-webgl | Giao diện thay thế khi trình duyệt không chạy được WebGL |
| LITE path | Chế độ đồ hoạ nhẹ cho GPU yếu (không MSAA, không bóng, ít vật thể) |
| Reduced motion | Thiết lập hệ điều hành yêu cầu giảm chuyển động |
| Gate (cổng Pro) | Hàm kiểm tra đăng nhập và gói trước khi chạy một hành động |
