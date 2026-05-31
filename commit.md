# Commit History & Progress Log

ไฟล์นี้ใช้สำหรับบันทึกประวัติการเปลี่ยนแปลงและการพัฒนาในโปรเจกต์ **AURA Wallet** เพื่อให้ง่ายต่อการติดตามและเตรียมตัวสำหรับ Commit ขึ้น GitHub ในอนาคต

---

## [2026-05-30] Refactoring CSS, JS Modules and Backend Integration

### 1. CSS & Layout Refactoring (Modular CSS)
*   ทำการแยกไฟล์ CSS ออกเป็นส่วนย่อยๆ (Modular CSS) เพื่อความง่ายในการดูแลรักษา โดยแบ่งเป็น:
    *   `theme.css` - จัดการตัวแปรสีและธีม (Light/Dark Mode)
    *   `layout.css` - จัดการโครงสร้างและ Grid ของหน้าเว็บ
    *   `components.css` - จัดการปุ่ม ฟอร์ม และส่วนประกอบย่อยต่างๆ
    *   `transactions.css` - จัดการกล่องธุรกรรมและอนิเมชันรายการ
*   รวมไฟล์ย่อยทั้งหมดมาไว้ที่ [styles.css](file:///g:/study-project/static/styles.css) ผ่านการใช้ `@import`
*   เชื่อมโยงไฟล์ CSS ใน [index.html](file:///g:/study-project/templates/index.html) ผ่านแท็ก `<link>` เพียงบรรทัดเดียว

### 2. Frontend JS Refactoring (ES Modules & Dynamic DOM)
*   เปลี่ยนการเรียกใช้งานสคริปต์ใน HTML ให้เป็นระบบโมดูลด้วยการระบุ `type="module"`
*   แยกไฟล์ตรรกะงานออกเป็นโมดูลเฉพาะทาง:
    *   [Load-Transactions.js](file:///g:/study-project/static/Load-Transactions.js) - ดึงข้อมูลธุรกรรมจาก Backend แล้วนำมาสร้างเป็น HTML Element ทีละตัวแปร (Method A: `createElement()`) เพื่อจัดรูปแบบการแสดงผลอย่างสวยงามตามคลาส CSS
    *   [Total-Balance.js](file:///g:/study-project/static/Total-Balance.js) - ดึงข้อมูลยอดเงินคงเหลือจาก Backend แล้วอัปเดตลงบนการ์ดแสดงผลยอดเงินหลัก (`#card-total-balance`)
    *   [script.js](file:///g:/study-project/static/script.js) - เป็นศูนย์กลางในการ import โมดูลต่างๆ และสั่งรันฟังก์ชันแสดงผลหลัก
*   นำเทคโนโลยี **Lucide Icons** มาช่วยจัดการแสดงไอคอนของรายรับ-รายจ่ายให้เหมาะสมตามสถานะข้อมูล

### 3. Backend Python & API Integration (sqlite3 & FastAPI)
*   **แก้ไขฟังก์ชันการคำนวณยอดเงินคงเหลือสุทธิ (`get_all_balance()`):**
    *   เขียน SQL Query ให้จบในคิวรีเดียวโดยใช้เทคนิค Subquery และคำสั่งคณิตศาสตร์บน SQL
    *   ใช้คำสั่ง `COALESCE` เพื่อป้องกันการบวกลบกับค่าที่เป็นว่าง (`NULL`) ในกรณีที่ยังไม่มีข้อมูลในตาราง
    *   ปิดการเชื่อมต่อฐานข้อมูล SQLite ทุกครั้งเมื่อเรียกคำสั่งเสร็จเพื่อป้องกันปัญหา DB Lock
*   **สร้าง API Route เพิ่มเติมใน [main.py](file:///g:/study-project/main.py):**
    *   เพิ่ม `@app.get("/api/total-balance")` สำหรับส่งยอดเงินรวมสุทธิไปยัง Frontend

---

## [2026-05-31] Implementation of Add Transaction & Filtering System

### 1. ระบบบันทึกธุรกรรม (Add Transaction)
*   **Backend (FastAPI & SQLite):**
    *   สร้าง Pydantic Model `TransactionRequest` เพื่อตรวจสอบความถูกต้องของข้อมูลจากฝั่งหน้าบ้าน
    *   กำหนดให้ `note: str = ""` เป็นตัวแปรประเภทข้อความและมีค่าเริ่มต้นเป็นค่าว่างเปล่า (Optional) เพื่อรองรับกรณีที่หน้าบ้านไม่ได้ส่งโน้ตมา
    *   สร้าง API Endpoint `@app.post("/api/add-transaction")` เพื่อดึงข้อมูลส่งไปบันทึกลงฐานข้อมูล SQLite ผ่านฟังก์ชัน `add_transaction()`
*   **Frontend (JS & DOM):**
    *   สร้างไฟล์ [Add-Transaction.js](file:///g:/study-project/static/Add-Transaction.js) รวบรวมข้อมูลผ่านการเลือกวิทยุ (Radio Checked) และตัวเลขยอดเงิน นำมาส่งหาเซิร์ฟเวอร์หลังบ้านในรูปแบบ JSON ด้วยคำสั่ง `fetch` แบบ POST และตั้งค่าหัวเว็บ `"Content-Type": "application/json"`
    *   ใน [script.js](file:///g:/study-project/static/script.js) ผูกอีเวนต์ `submit` กับฟอร์มกรอก และเรียกคำสั่ง `event.preventDefault()` เพื่อระงับไม่ให้หน้าเว็บทำการรีเฟรชตัวเองดั้งเดิม
    *   เมื่อหน้าบ้านเซฟข้อมูลสำเร็จ จะเคลียร์ฟอร์ม (`form.reset()`) และทำการเรียกคำสั่ง `loadTransactions()` และ `show_balance()` เพื่อดึงข้อมูลและประวัติการทำรายการล่าสุดมาแสดงผลบนจอแบบ Real-time ทันที

### 2. ระบบกรองประวัติการทำรายการ (Database-level Filtering)
*   **Backend (SQLite & FastAPI):**
    *   ปรับปรุงฟังก์ชัน `get_all_transactions(t_type=None)` ใน [wallet.py](file:///g:/study-project/wallet.py) ให้รองรับการกรองที่ระดับคิวรี SQL ผ่านคำสั่ง `WHERE type = ?` ร่วมกับพารามิเตอร์ เพื่อประสิทธิภาพการทำงานสูงสุดและปลอดภัยจาก SQL Injection
    *   ปรับปรุง API `@app.get("/api/transactions")` ใน [main.py](file:///g:/study-project/main.py) ให้รับค่าคีย์เวิร์ดของประเภทตัวกรองผ่าน URL (Query Parameter) และส่งต่อไปยังฐานข้อมูล
*   **Frontend (JS & HTML):**
    *   ปรับปรุงหน้าโครงสร้าง HTML ใน [index.html](file:///g:/study-project/templates/index.html) โดยลบโค้ดคลิกอินไลน์ `onclick` แบบเดิมออกทั้งหมด และหันมาใช้ระบบ **`data-filter`** ในแต่ละปุ่มกรองแทน (All, Income, Expense)
    *   เขียนตัวดักฟังอีเวนต์ใน [script.js](file:///g:/study-project/static/script.js) เพื่อวนลูปอ่านค่าปุ่มที่ถูกกดผ่านคีย์ `.dataset.filter` สลับคลาสการจัดแต่งธีมสว่าง `.active` และสั่งโหลดประวัติชุดใหม่ผ่าน `loadTransactions(filterType)`
    *   ปรับปรุงฟังก์ชันใน [Load-Transactions.js](file:///g:/study-project/static/Load-Transactions.js) ให้ยิงดึงข้อมูลตามพารามิเตอร์ที่กรอง และทำการเคลียร์คอนเทนเนอร์เก่าย่อย (`container.innerHTML = ""`) ก่อนเริ่มวาดรายการรอบใหม่ทุกครั้ง เพื่อป้องกันข้อมูลรายการธุรกรรมซ้อนกัน

---

## [2026-05-31] Refactoring Layout: Centered Dashboard with Bottom Floating Actions & Popup Modals

### 1. ปรับปรุงการจัดวางหน้าจอด้านหลักให้แสดงยอดเงินแบบกึ่งกลางจอ (Centered Dashboard Layout)
*   **HTML/CSS ใน [index.html](file:///g:/study-project/templates/index.html) และ [styles.css](file:///g:/study-project/static/styles.css):**
    *   เปลี่ยนโครงสร้างหลักของหน้าเว็บจากเดิมที่เป็นระบบ Grid 2 คอลัมน์ ซ้าย-ขวา ให้กลายเป็นคอลัมน์เดี่ยวแบบสมมาตรกลางหน้าจอ (`.dashboard-centered`)
    *   จัดแสดงตัวการ์ดกระปุกหมูออมสินทองคำ (.piggy-bank-glass) แสดงยอดเงินสุทธิ และกล่องสถิติรายรับ-รายจ่าย (.stats-grid) ไว้กึ่งกลางสายตาอย่างสมบูรณ์แบบ เพิ่มความหรูหราแบบ Minimal & Luxury
    *   ลบโครงสร้าง Grid และ Workspace Tabs แบบเก่าออกเพื่อไม่ให้เกิดการจัดวางซ้ำซ้อน

### 2. สร้างแถบปุ่มกดลอยด้านล่างจอ (Floating Quick Actions Bar)
*   **HTML/CSS ใน [index.html](file:///g:/study-project/templates/index.html) และ [styles.css](file:///g:/study-project/static/styles.css):**
    *   สร้างแถบเมนูแบบโปร่งแสง (Glassmorphic Floating Bar) ตรึงตำแหน่งไว้ที่กึ่งกลางล่างสุดของจอ (`position: fixed; bottom: 2rem; left: 50%`)
    *   ภายในมีปุ่มสำหรับเรียกใช้คำสั่ง **Add Transaction** และ **Recent Activity** พร้อมไอคอน Lucide มีความลื่นไหลและเอฟเฟกต์ Glow / Lift-up เมื่อนำเมาส์ไปชี้ (Hover state)

### 3. ระบบแสดงข้อมูลแบบหน้าต่างป๊อปอัป (Popup Modals/Overlays)
*   **HTML/CSS/JS ใน [index.html](file:///g:/study-project/templates/index.html), [styles.css](file:///g:/study-project/static/styles.css), [script.js](file:///g:/study-project/static/script.js):**
    *   สร้าง Overlay คลุมเต็มจอพร้อมความเบลอระดับพรีเมียม (`backdrop-filter: blur(12px)`) เพื่อแยกความสนใจมายังส่วนใช้งาน
    *   การ์ดป๊อปอัปติดตั้งระบบอนิเมชันเปิดแบบเด้งขยายตัวและเลื่อนเข้า (`cubic-bezier(0.34, 1.56, 0.64, 1)`) ให้ความรู้สึกพรีเมียมและโต้ตอบได้อย่างเป็นธรรมชาติ
    *   เพิ่มปุ่มปิด (Close Button) ที่มุมขวาบนของป๊อปอัป สามารถหมุนหมุนสลับสีเป็นโทนอันตรายแดงระเรื่อตอน Hover ได้อย่างสวยงาม
    *   **เขียนตรรกะใน [script.js](file:///g:/study-project/static/script.js):**
        *   เพิ่ม Event Listener จัดการการเปิด-ปิดหน้าต่าง ปิดป๊อปอัปเมื่อคลิกพื้นที่ด้านนอกของการ์ด (Backdrop click)
        *   **Auto-close on Success:** ทันทีที่ผู้ใช้บันทึกธุรกรรมลงฐานข้อมูลเสร็จสิ้น หน้าต่างกรอกข้อมูลจะทำการปิดตัวเองลงโดยอัตโนมัติ พร้อมอัปเดตยอดเงินในกระปุกหมูด้านหลังทันที

---

## [2026-05-31] Modular Refactoring: Separating Systems and Thai Documentation Comments

### 1. แยกไฟล์ระบบและจัดสัดส่วนโค้ดด้านหน้าบ้านให้เป็นระเบียบ (Separating JS and CSS Systems)
*   **สร้างโมดูลระบบป๊อปอัปใน [Modals.js](file:///g:/study-project/static/Modals.js):**
    *   แยกตัวดักฟังปุ่มเปิด-ปิด, การคลิกฉากหลังเพื่อปิดหน้าต่าง ออกมาไว้ที่ไฟล์นี้โดยเฉพาะเพื่อจัดเก็บอย่างเป็นระเบียบ
*   **สร้างโมดูลตัวกรองประวัติใน [Filters.js](file:///g:/study-project/static/Filters.js):**
    *   ย้ายตัวแปรสถานะฟิลเตอร์การกรองและตรรกะคลิกเมนูหลัก/ย่อย แยกมาอยู่ในโมดูลเพื่อควบคุมความสะอาด
*   **ปรับปรุงโมดูลฟอร์มใน [Add-Transaction.js](file:///g:/study-project/static/Add-Transaction.js) และ [Total-Balance.js](file:///g:/study-project/static/Total-Balance.js):**
    *   รวบรวมตัวดักฟัง Submit ฟอร์มและตัวคำนวณอัปเดตยอดคงเหลือหลักให้เป็นสัดส่วนชัดเจน
*   **จัดระบบนำเข้าที่จุดศูนย์กลาง [script.js](file:///g:/study-project/static/script.js):**
    *   ทำหน้าที่เป็นตัวประสานงานนำเข้าฟังก์ชันเริ่มต้น (`initModals()`, `initFilters()`, `initForm()`) ภายในอีเวนต์ `DOMContentLoaded`
*   **แยกไฟล์จัดระเบียบสไตล์ชีท (Modular CSS Cleanup):**
    *   ย้ายสไตล์กระปุกออมสินหมูทองคำและ Modals ไปยัง [components.css](file:///g:/study-project/static/components.css)
    *   ย้ายสไตล์จัดกึ่งกลางและหัวข้อไประบุใน [layout.css](file:///g:/study-project/static/layout.css)
    *   ย้ายสไตล์ถังขยะลบรายการและสถานะปุ่มตัวกรอง active ไปยัง [transactions.css](file:///g:/study-project/static/transactions.css)
    *   แก้ไขตัวแปรสีเริ่มต้นแบบ Adaptive ให้ถูกต้องใน [theme.css](file:///g:/study-project/static/theme.css)
    *   ทำให้ไฟล์ [styles.css](file:///g:/study-project/static/styles.css) คงเหลือเฉพาะแถบคำสั่งนำเข้าไฟล์สไตล์ย่อยเท่านั้น

### 2. เขียนคำอธิบายโค้ดระบบด้วยภาษาไทย (Thai Documentation Comments)
*   เพิ่มคำอธิบายความรับผิดชอบของโมดูลย่อย, พารามิเตอร์อินพุต, ขั้นตอนการทำงานของฟังก์ชัน AJAX, และพฤติกรรมการอัปเดตอินเทอร์เฟซ (DOM) ด้วยภาษาไทยอย่างละเอียดในทุกไฟล์ JavaScript




