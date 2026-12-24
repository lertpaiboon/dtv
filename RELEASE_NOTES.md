# Release Notes — deethavorn.com

บันทึกการเปลี่ยนแปลงหลักสำหรับเว็บไซต์บริษัท ดีถาวรการบัญชี จำกัด (`https://www.deethavorn.com`) เรียงจากใหม่ไปเก่า พร้อมรหัส Commit และคำสั่ง Rollback

---

## 2026-12-24 — Sitemap Pruning & `/services` `lastmod` Refresh
- **Commit:** `1868667`
- **ไฟล์ที่เปลี่ยน:** `src/lib/seo/sitemap-urls.ts`
- **สรุปการเปลี่ยนแปลง:**
  - ปรับ `sitemap.xml` ให้โฟกัสที่ **13 หน้าบริการหลักที่มีเนื้อหาลึก (10–12 Sections)** ได้แก่ `/services`, 4 หมวดหลัก (`accounting-tax`, `audit`, `business-registration`, `hr-payroll`) และ 8 บริการย่อยหลัก (`monthly-accounting`, `annual-financial-statements`, `tax-filing`, `tax-consulting`, `wealth-transfer`, `company-registration`, `vat-registration`, `company-amendment`)
  - อัปเดต `lastModified` เฉพาะกลุ่ม `/services*` เป็น `2026-12-24` (หน้าอื่นอย่าง `/about`, `/pricing`, `/faq`, `/contact`, `/privacy-policy` คง `2026-11-26` ตามเดิม)
  - พัก 8 หน้าย่อยกลุ่ม template สั้นออกจาก `sitemap.xml` ชั่วคราว (`trademark-registration`, `payroll-outsourcing`, `hr-system`, `visa-work-permit`, `recruitment`, `provident-fund`, `group-insurance`, `keyman-insurance`) โดยหน้าเว็บทั้ง 8 ยังเปิดเข้าได้ปกติ ไม่ติด `noindex` และเปิดกลับเข้า Sitemap ได้ทุกเมื่อ
- **การดำเนินการหลัง Deploy:**
  - ส่ง `sitemap.xml` ซ้ำ 1 ครั้งใน Google Search Console
  - พักการ deploy โค้ด 5–7 วันเพื่อให้ hash ไฟล์ JS นิ่ง
- **Rollback เฉพาะรายการนี้:**
  ```powershell
  git revert 1868667 --no-edit; git push origin main
  ```

---

## 2026-12-20 — `/services` Hub Redesign, First-Paint Visibility & RSS Feed

### 1. ปรับเนื้อหาและดีไซน์หน้า `/services` ให้เข้ากับ Design System เดิม
- **Commits:** `417d39a` (โครงสร้างเนื้อหาใหม่), `a83a7c1` (ปรับดีไซน์ให้เข้ากับระบบเดิมของดีถาวร)
- **ไฟล์ที่เปลี่ยน:** `src/app/services/page.tsx`, `src/app/globals.css`
- **สรุปการเปลี่ยนแปลง:**
  - ลดความซ้ำของเนื้อหากับหน้าแรก `/` จาก **`95.1%` → `24.5%`** (ต่ำกว่าเกณฑ์ 30%)
  - ใช้โครงสร้าง Native Design System ของดีถาวร: `.silo-hero__grid` + การ์ดราคา `.silo-hero__card`, คู่มือเลือกบริการตามระยะธุรกิจ `.ma-for` 4 คอลัมน์, สารบัญ 4 หมวดหลัก + 16 บริการย่อย `.services__grid` (7+5 / 5+7) ที่เขียนคำอธิบายใหม่ทั้งหมด, ตารางเปรียบเทียบขอบเขตงานและกรอบราคา `.ma-why` พื้นหลัง Deep Navy, และ FAQ เฉพาะหน้า `/services` 5 ข้อพร้อม `FAQPage` JSON-LD
  - คง `BreadcrumbList`, `CollectionPage`/`ItemList` (20 รายการ) และฟอร์ม `#contact` ครบถ้วน
- **Rollback เฉพาะหน้า `/services` (กลับไปจุดพัก `f84d392`):**
  ```powershell
  git revert f84d392..a83a7c1 --no-edit; git push origin main
  ```

### 2. แสดงผล First Paint (`opacity: 1`) & เพิ่ม RSS 2.0 Feed (`/feed.xml`)
- **Commit:** `f84d392`
- **ไฟล์ที่เปลี่ยน:** `src/app/globals.css`, `src/lib/articles/queries.ts`, `src/app/feed.xml/route.ts`, `src/app/layout.tsx`, `public/robots.txt`
- **สรุปการเปลี่ยนแปลง:**
  - เปลี่ยน `.reveal-on-scroll` และ `.reveal-on-scroll.is-revealed` เป็น `opacity: 1; transform: none;` เพื่อให้การ์ดบริการและลิงก์ภายใน 20 บริการย่อยมองเห็นทันทีตั้งแต่โหลด HTML (ไม่ต้องรอ JS `IntersectionObserver`)
  - เพิ่ม RSS 2.0 Feed ที่ `/feed.xml` (ดึงเฉพาะบทความ `PUBLISHED`, `isNoIndex: false` และ canonical ตรงโดเมน, `revalidate = 3600`)
  - ประกาศ `<link rel="alternate" type="application/rss+xml" ... href="https://www.deethavorn.com/feed.xml" />` ใน `<head>` และเพิ่ม `Allow: /feed.xml` ใน `public/robots.txt`

---

## 2026-12-07 — Services Hub Schema, Internal Links & Mobile-First SSR Nav
- **Commit:** `278c90f`
- **ไฟล์ที่เปลี่ยน:** `src/lib/seo/service-schema.ts`, `src/app/services/page.tsx`, `src/components/Services.tsx`, `src/components/Header.tsx`, `src/app/globals.css`
- **สรุปการเปลี่ยนแปลง:**
  - เพิ่ม `BreadcrumbList` และ `CollectionPage`/`ItemList` (20 รายการ) JSON-LD ให้หน้า `/services`
  - แก้ลิงก์ปุ่มบน `/services` จาก `/#contact` → `#contact`, ลิงก์ `/#pricing` → `/pricing`, และซ่อน self-link `ดูบริการทั้งหมด →` เฉพาะเมื่ออยู่บนหน้า `/services`
  - ปรับเมนูมือถือ (`#mobile-nav`) ให้ render อยู่ใน SSR HTML ตั้งแต่แรกและซ่อนด้วย `hidden` + `aria-hidden` เพื่อรองรับ Mobile-First Indexing

---

## 2026-11-26 — Per-Page Metadata, Author `sameAs` Normalization & Service JSON-LD
- **Commits:** `f1e747c`, `b022b70`
- **สรุปการเปลี่ยนแปลง:**
  - เพิ่ม helper `buildPublicPageMetadata` สำหรับ OpenGraph/Twitter และ Canonical เฉพาะรายหน้า
  - แยก `SITE_STATIC_LASTMOD` ออกจากวันที่แก้ไขบทความใน `sitemap.xml`
  - ปรับ URL `sameAs` ของผู้เขียนให้ชี้ canonical `/about` และเพิ่ม `Service` + `BreadcrumbList` JSON-LD ให้หน้าบริการหมวดหลักและบริการย่อย
