# Standard prompt — 3D scroll website

Copy one of the versions below, fill in the `<…>` parts, delete what you don't need, and send it to Claude Code (in this repo, `/web-3d-scroll` loads the skill). Anything left blank is decided by the skill with sensible defaults.

The prompt can be in Vietnamese or English. The skill always asks for the transitions (and the pattern, if missing) in one question before building, so the fastest prompt only needs the brand and its products.

---

## Bản siêu nhanh (tiếng Việt, 3 dòng)

```markdown
/web-3d-scroll Làm web 3D scroll quảng cáo cho <Thương hiệu> — <bán gì, cho ai>.
Sản phẩm/chương: <SP 1>, <SP 2>, <SP 3>, <SP 4>. Cảm giác: <3 từ>. Chữ trên web: <tiếng Việt | English>.
Ảnh: Gemini qua Chrome. Cuối trang: <menu/bảng giá + nút "…" → link>.
```

Muốn trang nhẹ, không 3D, kiểu tạp chí với chữ trồi lên và hiệu ứng lò xo (như Baseline), thêm vào dòng 2: `Không dùng 3D: chữ lớn trồi lên, ảnh parallax, màn chờ trượt lên.`

Muốn kiểu "landing SaaS nổi trên một vật thể 3D" (như Ascend), thêm vào dòng 2: `Vật thể 3D: hành tinh/sản phẩm phía sau cả trang, cuộn làm nó bay lên rồi lượn trái–phải.`

Ví dụ: `/web-3d-scroll Làm web 3D scroll quảng cáo cho Sương Coffee — cà phê muối cho giới trẻ. Sản phẩm: cà phê muối, cà phê trứng, cốt dừa, bộ phin mang về. Cảm giác: ấm, đậm, ngon mắt. Chữ tiếng Việt. Ảnh Gemini qua Chrome. Cuối trang: menu 8 món + giỏ hàng, nút "Đặt ngay".`

## Bản ngắn (tiếng Việt, chọn trước mọi thứ, không cần hỏi lại)

```markdown
/web-3d-scroll Làm web 3D scroll cho <Thương hiệu> (slug: <slug>): <một câu câu chuyện>.
- Mẫu trang: <A. Mỗi chương một vật thể 3D | B. Kể chuyện cuộn, máy quay bay | C. Sân khấu ảnh lớn + hạt | D. Trang nội dung có 2–3 khoảnh khắc 3D | E. Một cảnh 3D cố định sau cả trang, cuộn điều khiển (trường hạt/vật lý, hoặc một vật thể chủ đạo như hành tinh, sản phẩm) | F. Trang tạp chí chuyển động, không 3D (chữ trồi lên sau mặt nạ, lò xo, ảnh parallax)>
- Màn chờ (loader): <không | logo + thanh tiến độ rồi rèm trượt lên (mặc định cho F) | bộ đếm 000→100 rồi trượt lên | % đang tải>
- Hiệu ứng hero (mẫu F): <ảnh parallax | cọ chuột để lộ ảnh thứ hai (cần 2 ảnh cùng bố cục) | không>
- Menu & form: <menu toàn màn hình | modal đặt lịch/liên hệ (form chỉ là UI, không gửi đi) | không>
- Vật thể 3D chính (mẫu E): <hành tinh | sản phẩm | trường hạt> — cuộn làm gì: <bay lên từ đáy, thu nhỏ, lượn trái ↔ phải, xoay…>
- Chương / section: 1) <tiêu đề — vật thể/ảnh/nội dung>, 2) <…>, 3) <…>, 4) <…>
- Asset 3D: <dựng bằng code (mặc định) | file .glb của tôi tại … | link có sẵn (chỉ hotlink, ghi chú giấy phép)>
- Chuyển cảnh: <burn | scan | ink | melt | iris | ripple | zoom | blinds | pixel | crossfade>, gán chương: <1=zoom, 2=melt…>
- Màu: nền <#hex>, chữ <#hex>, nhấn <#hex>. Font: <tiêu đề> + <thân> (có dấu tiếng Việt)
- Ảnh: Gemini <API | qua Chrome, giữ dấu ✦>, phong cách: <vài chữ>
- Cuối trang: <menu/catalog/form> + CTA "<chữ nút>" → <link/mailto/toast demo>
- Nghiệm thu: 8 cỡ màn hình, không cuộn ngang, có fallback, kiểm tra trên trình duyệt thật.
```

---

## Full version

```markdown
# Build a 3D scroll website: <Brand>

Use the web-3d-scroll skill. Add it to the gallery as apps/<slug> (platform Web).

## 1. Brand & story
- Brand / slug: <Brand> / <slug>
- One sentence: <what it is, for whom>
- Feeling (3 words): <e.g. quiet, crafted, warm>
- Language of the copy: <English / Vietnamese / bilingual + a second script for subtitles, e.g. Japanese>
- References / mood: <links or names; "like Kibori", "like Kage">

## 2. Pattern & motion
- Pattern: <A. Stage + Track (one 3D object per chapter) | B. Scroll story (sections, parallax cut-outs, moving camera) | C. Image stage (full-bleed photos + particles + floating photo cards) | D. Content page with 3D inserts (one canvas, scissored views, sticky scrub) | E. Scroll-driven single scene: a physics/particle field or one hero object such as a planet or product (studios, agencies, SaaS, tech) | F. Editorial motion page, no WebGL: clip-mask type, spring reveals, parallax photos, loader curtain>
- Loader: <none | wordmark + progress bar, curtain slides up (default for F) | percentage>
- Transitions (pick 2–4, or leave blank and the skill will ask): <burn | scan | ink | melt | iris | ripple | zoom | blinds | pixel | crossfade> — preview them in templates/transitions-lab.html; optionally say which chapter gets which
- Intro: <big wordmark + particles | a hero object | a full-bleed plate | a huge object rising from below the fold (Ascend)>
- 3D assets: <procedural (default) | my .glb at … | hotlinked URLs (kept hotlinked, licence noted in AI_PROMPT.md)>
- Pointer: <parallax only | drag to rotate the object | hover glow>

## 3. Chapters (4–8)
| # | Title | Subtitle (2nd language) | Lede (1 sentence) | 3D object + material | Plate image idea | 3 facts (label: value) |
|---|---|---|---|---|---|---|
| 1 | <Title> | <subtitle> | <lede> | <orb / knot / bowl / ring / my model.glb> + <glass / ceramic / metal / wood> <#hex> | <scene behind it> | <Label: value; …> |
| 2 | … | … | … | … | … | … |

## 4. Visual system
- Colours: bg <#hex>, ink <#hex>, muted <#hex>, accent <#hex>
- Fonts (Google Fonts): display <font, weight>, body <font, weight>
- Details: <vignette, grain, thin rules, vertical Japanese text, numbered chapters…>

## 5. Images (Gemini)
- Style bible: <medium, light, palette, lens, mood — or "derive it from the colours above">
- Need: <chapter plates | hero plate | foreground cut-outs | material textures | product photos | gallery cover>
- How: <API — GEMINI_API_KEY is set | I will generate in the Gemini app — give me the prompts>

## 6. After the scroll (finale)
- Sections: <catalog/index of the pieces with prices | about/atelier | testimonials | FAQ>
- Call to action: <button text> → <mailto / form / booking link / Stripe payment link>
- Footer: <address, socials, copyright>

## 7. Acceptance
- Responsive at 1440 / 820 / 390, no horizontal scroll, works with reduced motion and without WebGL
- Smooth on a mid-range laptop; page assets under ~5 MB; no text inside images
- Verify in the browser (scroll through every chapter, nav jumps, finale) and report what you checked
```

---

## Short version (one paragraph)

```markdown
Use the web-3d-scroll skill to build a 3D scroll site for <Brand> (<slug>): <one-sentence story>.
<N> chapters: <Title 1 — object/material>, <Title 2 — …>, <…>. Colours <bg #hex / accent #hex>,
fonts <display> + <body>, <transition> transitions, finale with <catalog + CTA "…" → link>.
Images with Gemini (<API | give me prompts>) in a <style bible in a few words> style.
Add it to the gallery and verify at 1440/820/390.
```

---

## Filled example

```markdown
# Build a 3D scroll website: Sora Tea

Use the web-3d-scroll skill. Add it to the gallery as apps/sora (platform Web).

## 1. Brand & story
- Brand / slug: Sora Tea / sora
- One sentence: A single-origin tea house in Uji selling four teas, each with its own ritual.
- Feeling: still, green, luminous
- Language: English, Japanese subtitles
- References: like Kibori, but softer and greener

## 2. Pattern & motion
- Pattern: Stage + Track
- Transition: ink bleed (dark green ink, no fire)
- Intro: wordmark "SORA 空" with drifting tea-dust particles
- Pointer: parallax + drag to rotate

## 3. Chapters
| # | Title | Subtitle | Lede | 3D object + material | Plate | Facts |
|---|---|---|---|---|---|---|
| 1 | Matcha | 抹茶 | Stone-ground for an hour to make thirty grams. | bowl, ceramic #2f4a2a, tilt 0.6 | a granite tea mill in morning light | Grind: 60 min; Harvest: May; Grade: Ceremonial |
| 2 | Gyokuro | 玉露 | Shaded for three weeks until the leaf turns sweet. | orb, glass #b8d8a0 | tea fields under black shade cloth | Shade: 21 days; Steep: 50 °C; Origin: Uji |
| 3 | Hojicha | ほうじ茶 | Roasted over charcoal until it smells of autumn. | ring, metal #a8742f | a roasting drum glowing with charcoal | Roast: 200 °C; Caffeine: low; Notes: cocoa |
| 4 | Sencha | 煎茶 | The everyday green, rolled into fine needles. | knot, ceramic #6f8f4a | a wooden tray of rolled tea needles | Steam: 40 s; Steep: 70 °C; Harvest: April |

## 4. Visual system
- Colours: bg #0c110c, ink #eef1e6, muted #93a08a, accent #9fd36b
- Fonts: display "Cormorant Garamond" 300, body "Inter" 300/400
- Details: grain, thin rules, vertical Japanese subtitle on desktop

## 5. Images
- Style bible: soft morning-light still life photography, jade and moss greens with one warm gold accent, 85mm, shallow depth of field, matte, airy
- Need: 4 chapter plates, gallery cover
- How: give me the prompts, I will generate in the Gemini app

## 6. Finale
- Sections: the four teas with prices (from ¥2,400), "Visit the tea house" with address
- CTA: "Reserve a tasting" → https://example.com/booking
- Footer: Uji, Kyoto · Instagram · © Sora Tea

## 7. Acceptance
- Responsive at 1440 / 820 / 390, reduced motion and no-WebGL fallback, assets < 5 MB, verify in the browser
```
