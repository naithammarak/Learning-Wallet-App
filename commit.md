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
