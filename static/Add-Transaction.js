/**
 * ==========================================================================
 * ระบบบันทึกธุรกรรมเพิ่มเงิน (Add Transaction Controller Module)
 * ==========================================================================
 * โมดูลนี้ทำหน้าที่ในการประมวลผลฟอร์มธุรกรรมใหม่ (แบบฟอร์มการออมเงิน/ค่าใช้จ่าย)
 * ส่งคำขอเซฟข้อมูลผ่าน POST API และรีโหลดข้อมูลบนหน้าจอโดยอัตโนมัติพร้อมปิดป๊อปอัป
 */

import { loadTransactions } from "./Load-Transactions.js";
import { show_balance } from "./Total-Balance.js";
import { closeModal } from "./Modals.js";

// ฟังก์ชันสำหรับส่งข้อมูลธุรกรรมที่กรอกไปยัง API หลังบ้านในรูปแบบ JSON
export const add_transaction_send = async() => {
    // ดึงค่าข้อมูลจาก DOM input ต่าง ๆ บนแบบฟอร์ม
    const type = document.querySelector("input[name='type']:checked").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const note = document.getElementById("note").value;

    // ส่งคำขอแบบ POST ไปยัง Endpoint /api/add-transaction
    const response = await fetch("/api/add-transaction", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "type": type,
            "amount": amount,
            "category": category,
            "note": note
        })
    });
    
    return response.json();
};

// ฟังก์ชันหลักสำหรับตั้งค่าตัวดักจับอีเวนต์ Submit บนฟอร์มบันทึกรายการ
export function initForm() {
    const form = document.getElementById("transaction-form");

    if (form) {
        form.addEventListener("submit", async (event) => {
            // ระงับไม่ให้หน้าจอทำการรีเฟรชตัวเองตามพฤติกรรมดั้งเดิมของเว็บบราวเซอร์
            event.preventDefault();

            // ส่งข้อมูลไปยังเซิร์ฟเวอร์หลังบ้าน
            const result = await add_transaction_send();

            // ตรวจสอบว่าส่งสำเร็จหรือไม่
            if (result.message === "done!") {
                // เคลียร์ค่าทั้งหมดในฟอร์มให้พร้อมสำหรับการป้อนครั้งถัดไป
                form.reset();
                
                // อ่านค่าตัวคัดกรองปัจจุบันที่หน้าจอกำลังคัดเลือกแสดงผลอยู่ เพื่อรีโหลดข้อมูลได้ตรงสถานะ
                const activeType = document.querySelector(".tab-btn.active")?.dataset.filter || "all";
                const activeCategory = document.querySelector(".category-pill.active")?.dataset.category || "all";
                
                // โหลดหน้าประวัติและคำนวณเงินในกระปุกออมสินใหม่
                await loadTransactions(activeType, activeCategory);
                await show_balance();
                
                // ปิดป๊อปอัปบันทึกข้อมูลธุรกรรมลงอัตโนมัติเพื่อให้เห็นผลการบันทึกด้านหลัง
                closeModal("modal-add");
            }
        });
    }
}