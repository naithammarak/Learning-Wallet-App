/**
 * ==========================================================================
 * ระบบตัวคัดกรองธุรกรรม (Transactions Filtering Module)
 * ==========================================================================
 * โมดูลนี้ทำหน้าที่ควบคุมการคัดกรองข้อมูลธุรกรรม ทั้งสองรูปแบบพร้อมกัน (Dual Filtering)
 * 1. ตัวกรองประเภทหลัก (Filter Type Tabs): All, Income, Expense
 * 2. ตัวกรองหมวดหมู่ย่อย (Category Pills Filter): Salary, Food, Shopping, etc.
 */

import { loadTransactions } from "./Load-Transactions.js";

// ตัวแปรเก็บสถานะการคัดกรองปัจจุบันไว้ในหน่วยความจำ
export let currentFilterType = "all";
export let currentFilterCategory = "all";

// ฟังก์ชันหลักสำหรับตั้งค่าตัวคัดกรอง (Event Listeners) ทั้งหมด
export function initFilters() {
    const filter_tabs = document.querySelectorAll(".tab-btn");
    const categoryPills = document.querySelectorAll(".category-pill");

    // 1. ผูกความสัมพันธ์การทำงานของแถบหลัก (All / Income / Expense Tabs)
    filter_tabs.forEach(button => {
        button.addEventListener("click", (event) => {
            // อ่านค่า data-filter ที่เลือกใช้งาน เช่น "income"
            currentFilterType = event.currentTarget.dataset.filter;

            // สลับสถานะไฮไลต์ของคลาส .active ให้มีเฉพาะปุ่มที่กำลังกด
            filter_tabs.forEach(btn => btn.classList.remove("active"));
            event.currentTarget.classList.add("active");

            // สั่งโหลดข้อมูลรายการล่าสุดโดยใช้ตัวกรองปัจจุบันทั้งสองตัวร่วมกัน
            loadTransactions(currentFilterType, currentFilterCategory);
        });
    });

    // 2. ผูกความสัมพันธ์การทำงานของปุ่มหมวดหมู่ (Category pills)
    categoryPills.forEach(pill => {
        pill.addEventListener("click", (event) => {
            const clickedCategory = event.currentTarget.dataset.category;

            // ตรวจสอบว่าปุ่มหมวดหมู่นี้ถูกเลือกอยู่ก่อนแล้วหรือไม่ (Toggle Behavior)
            if (currentFilterCategory === clickedCategory) {
                // ถ้าเลือกอยู่แล้ว -> ยกเลิกการเลือกเป็นค่าเริ่มต้น "all"
                currentFilterCategory = "all";
                event.currentTarget.classList.remove("active");
            } else {
                // ถ้ายังไม่ได้เลือก -> กำหนดให้หมวดหมู่นี้ใช้งาน และยกเลิกสถานะปุ่มอื่น ๆ
                currentFilterCategory = clickedCategory;
                categoryPills.forEach(p => p.classList.remove("active"));
                event.currentTarget.classList.add("active");
            }

            // โหลดรายการใหม่พร้อมตัวกรองหลักและหมวดหมู่ที่เพิ่งปรับปรุง
            loadTransactions(currentFilterType, currentFilterCategory);
        });
    });
}
