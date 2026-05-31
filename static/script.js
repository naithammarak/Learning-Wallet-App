/**
 * ==========================================================================
 * ศูนย์กลางประสานงานระบบของแอปพลิเคชัน (Main App Orchestrator / Entrypoint)
 * ==========================================================================
 * ไฟล์นี้ทำหน้าที่นำเข้าโมดูลย่อยของระบบต่างๆ และประมวลผลการทำงานหลักร่วมกัน
 * เมื่อโครงสร้างหน้าเว็บบนเบราว์เซอร์เตรียมพร้อมใช้งาน (DOMContentLoaded)
 */

import { loadTransactions } from "./Load-Transactions.js";
import { show_balance } from "./Total-Balance.js";
import { initModals } from "./Modals.js";
import { initFilters } from "./Filters.js";
import { initForm } from "./Add-Transaction.js";

// ทำงานเมื่อเว็บบราวเซอร์ทำการโหลด DOM สถาปัตยกรรมหลักเสร็จเรียบร้อย
document.addEventListener("DOMContentLoaded", () => {
    // 1. เรียกคำนวณและแสดงยอดเงินออมทั้งหมดในกระปุกหมูทองและกล่องสถิติ
    show_balance();

    // 2. เรียกโหลดและสร้างแถบรายการประวัติธุรกรรมล่าสุดทั้งหมด
    loadTransactions();

    // 3. เริ่มระบบเตรียมกลไกสลับป๊อปอัป Modals (Add Transaction / Recent Activity)
    initModals();

    // 4. เริ่มระบบเตรียมกลไกคัดกรองข้อมูล (Filter Tabs & Category Pills)
    initFilters();

    // 5. เริ่มระบบการส่งแบบฟอร์มการออมและกรอกรายละเอียดเงิน
    initForm();
});
