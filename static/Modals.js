/**
 * ==========================================================================
 * ระบบจัดการหน้าต่างป๊อปอัป (Popup Modals Manager Module)
 * ==========================================================================
 * โมดูลนี้ทำหน้าที่ควบคุมการเปิด-ปิดหน้าต่างโต้ตอบ (Modals) บนหน้าเว็บ
 * มีการจัดการแอนิเมชันเปิด/ปิด และรองรับการปิดเมื่อผู้ใช้คลิกด้านนอกการ์ด (Backdrop click)
 */

// ฟังก์ชันสำหรับเปิดป๊อปอัปตาม ID ของหน้าต่างที่ต้องการ
export function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add("active"); // เพิ่มคลาส active เพื่อสั่งให้ Overlay และการ์ดแสดงผล (Transition CSS)
    }
}

// ฟังก์ชันสำหรับปิดป๊อปอัปตาม ID ของหน้าต่างที่ต้องการ
export function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("active"); // ลบคลาส active เพื่อสั่งซ่อนป๊อปอัปและปิดอินเทอร์เฟซ
    }
}

// ฟังก์ชันหลักสำหรับตั้งค่าตัวรับฟังก์ชันคลิก (Event Listeners) ของป๊อปอัปทั้งหมด
export function initModals() {
    const modalAdd = document.getElementById("modal-add");
    const modalHistory = document.getElementById("modal-history");
    const btnOpenAdd = document.getElementById("btn-open-add");
    const btnOpenHistory = document.getElementById("btn-open-history");
    const btnCloseAdd = document.getElementById("btn-close-add");
    const btnCloseHistory = document.getElementById("btn-close-history");

    // 1. ปุ่มเปิดหน้าต่างเพิ่มธุรกรรม (Add Transaction Form Popup)
    if (btnOpenAdd) {
        btnOpenAdd.addEventListener("click", () => openModal("modal-add"));
    }

    // 2. ปุ่มเปิดหน้าต่างแสดงประวัติธุรกรรมย้อนหลัง (Recent Activity List Popup)
    if (btnOpenHistory) {
        btnOpenHistory.addEventListener("click", () => openModal("modal-history"));
    }

    // 3. ปุ่มกากบาทเพื่อปิดหน้าต่างเพิ่มธุรกรรม
    if (btnCloseAdd) {
        btnCloseAdd.addEventListener("click", () => closeModal("modal-add"));
    }

    // 4. ปุ่มกากบาทเพื่อปิดหน้าต่างประวัติย้อนหลัง
    if (btnCloseHistory) {
        btnCloseHistory.addEventListener("click", () => closeModal("modal-history"));
    }

    // 5. ปิดหน้าต่างป๊อปอัปโดยอัตโนมัติเมื่อผู้ใช้คลิกบนพื้นที่เบลอว่าง ๆ นอกการ์ดแสดงผล
    [modalAdd, modalHistory].forEach(modal => {
        if (modal) {
            modal.addEventListener("click", (event) => {
                // ตรวจสอบว่าจุดที่คลิกต้องเป็นฉากหลัง (modal-overlay) โดยตรง ไม่ใช่การ์ดป๊อปอัปด้านใน
                if (event.target === modal) {
                    modal.classList.remove("active");
                }
            });
        }
    });
}
