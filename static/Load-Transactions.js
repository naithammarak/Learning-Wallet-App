/**
 * ==========================================================================
 * โมดูลโหลดและแสดงผลธุรกรรมหลัก (Transactions List Rendering Module)
 * ==========================================================================
 * ทำหน้าที่ดึงข้อมูลธุรกรรมจากฐานข้อมูล SQLite ผ่าน API บัญชี
 * จากนั้นทำการคัดกรองข้อมูล, จัดกลุ่มตามวัน (แยกวัน), และสร้าง HTML Element ทีละแถว
 * พร้อมติดตั้งปุ่มลบรายการในแต่ละธุรกรรมแยกชิ้น
 */

import { show_balance } from "./Total-Balance.js";

// ฟังก์ชันหลักในการดึงข้อมูลประวัติ และวาดโครงสร้างรายการลงในหน้าจอ
export async function loadTransactions(filterType = "all", filterCategory = "all") {
    // 1. ยิงดึงข้อมูลธุรกรรมจากเซิร์ฟเวอร์แยกตามประเภทตัวกรอง (all, income, expense)
    const response = await fetch(`/api/transactions?type=${filterType}`);
    let data = await response.json();

    // 2. คัดกรองข้อมูลด้วยหมวดหมู่ย่อย (Category) ฝั่งหน้าบ้าน (Client-side filtering)
    if (filterCategory && filterCategory !== "all") {
        data = data.filter(row => row[3] === filterCategory);
    }

    const container = document.getElementById("show-transactions");
    container.innerHTML = ""; // เคลียร์รายการเก่าออกทั้งหมดเพื่อป้องกันการซ้อนทับ

    // 3. จัดการสถานะเมื่อไม่พบข้อมูลธุรกรรม (Empty State Control)
    const emptyState = document.getElementById("empty-state");
    if (data.length === 0) {
        if (emptyState) emptyState.classList.remove("hidden");
        return;
    } else {
        if (emptyState) emptyState.classList.add("hidden");
    }

    // 4. จัดกลุ่มข้อมูลธุรกรรมแยกตามวันที่ (Date Grouping - แยกวัน)
    // ผลลัพธ์จะได้ออบเจกต์ในรูปแบบ { "2026-05-31": [row, row], "2026-05-30": [row] }
    const dateGroups = {};
    data.forEach(row => {
        const fullDate = row[4] || "";
        const dateKey = fullDate.split(" ")[0] || "Unknown"; // สกัดเอาเฉพาะส่วน "YYYY-MM-DD"
        if (!dateGroups[dateKey]) {
            dateGroups[dateKey] = [];
        }
        dateGroups[dateKey].push(row);
    });

    // 5. เรียงลำดับกลุ่มวันที่จากใหม่สุดไปเก่าสุด (Descending Chronological Sort)
    const sortedDates = Object.keys(dateGroups).sort((a, b) => b.localeCompare(a));

    // 6. วนลูปวาดกล่องกลุ่มของแต่ละวันลงบนอินเทอร์เฟซ
    sortedDates.forEach(dateKey => {
        // สร้างคอนเทนเนอร์หลักของวัน
        const dateGroupContainer = document.createElement("div");
        dateGroupContainer.classList.add("date-group");

        // สร้างแถบชื่อระบุวัน (เช่น "วันนี้", "เมื่อวาน", หรือ "1 พฤษภาคม 2026")
        const groupTitle = document.createElement("div");
        groupTitle.classList.add("date-group-title");
        groupTitle.textContent = formatDate(dateKey);
        dateGroupContainer.appendChild(groupTitle);

        // วนลูปสร้างรายการแต่ละธุรกรรมภายใต้กลุ่มวันนั้นๆ
        dateGroups[dateKey].forEach(row => {
            const t_id = row[0];       // ไอดีรายการในฐานข้อมูล (ใช้สำหรับอ้างอิงตอนลบ)
            const type = row[1];       // ประเภท (income / expense)
            const amount = row[2];     // ยอดเงิน
            const category = row[3];   // หมวดหมู่
            const date = row[4];       // วันเวลาเต็ม
            const note = row[5];       // รายละเอียดเพิ่มเติม

            // สร้างการ์ดธุรกรรม
            const transaction_bar = document.createElement("div");
            transaction_bar.classList.add("transaction-bar", type);

            // ส่วนรายละเอียดฝั่งซ้าย (ไอคอน, หมวดหมู่, เวลา, โน้ต)
            const bar_left = document.createElement("div");
            bar_left.classList.add("bar-left");

            // กล่องไอคอนสถานะรายรับ/รายจ่าย
            const bar_icon = document.createElement("div");
            bar_icon.classList.add("bar-icon", type);

            const isIncome = type === "income";
            const icon = document.createElement("i");
            icon.setAttribute("data-lucide", isIncome ? "arrow-up-right" : "arrow-down-left");
            bar_icon.appendChild(icon);

            // ข้อมูลอธิบายธุรกรรม
            const bar_details = document.createElement("div");
            bar_details.classList.add("bar-details");

            const bar_header = document.createElement("div");
            bar_header.classList.add("bar-header");

            const bar_header_category = document.createElement("span");
            bar_header_category.classList.add("bar-category");
            bar_header_category.textContent = category;

            const bar_type = document.createElement("span");
            bar_type.classList.add("bar-type");
            bar_type.textContent = `(${type})`;

            bar_header.appendChild(bar_header_category);
            bar_header.appendChild(bar_type);

            // แสดงเฉพาะเวลา "HH:MM" หากจัดกลุ่มด้วยหัวข้อวันแล้ว
            const bar_time = document.createElement("span");
            bar_time.classList.add("bar-time");
            const timePart = date.split(" ")[1] || date.split("T")[1] || "";
            bar_time.textContent = timePart ? timePart.substring(0, 5) : date;

            bar_details.appendChild(bar_header);
            bar_details.appendChild(bar_time);

            // แสดงโน้ตบันทึกเพิ่มเติม (ถ้าผู้ใช้ป้อนข้อมูลมา)
            if (note && note.trim() !== "") {
                const bar_note = document.createElement("span");
                bar_note.classList.add("bar-note");
                bar_note.textContent = note.trim();
                bar_details.appendChild(bar_note);
            }

            bar_left.appendChild(bar_icon);
            bar_left.appendChild(bar_details);

            // ส่วนจำนวนเงินและปุ่มลบฝั่งขวา
            const bar_right = document.createElement("div");
            bar_right.classList.add("bar-right");

            const bar_amount = document.createElement("span");
            bar_amount.classList.add("bar-amount");
            bar_amount.textContent = `${isIncome ? "+" : "-"} ฿${parseFloat(amount).toFixed(2)}`;
            bar_right.appendChild(bar_amount);

            // ปุ่มลบรายการธุรกรรม (Delete Button)
            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add("btn-delete-trans");
            deleteBtn.setAttribute("title", "ลบรายการ");
            
            const deleteIcon = document.createElement("i");
            deleteIcon.setAttribute("data-lucide", "trash-2");
            deleteBtn.appendChild(deleteIcon);

            // ดักจับอีเวนต์ลบเมื่อกดคลิก
            deleteBtn.addEventListener("click", async (event) => {
                event.stopPropagation(); // ป้องกันการกดทะลุไปยังแผงอื่น
                
                if (confirm(`คุณต้องการลบรายการ "${category}" จำนวน ฿${parseFloat(amount).toFixed(2)} ใช่หรือไม่?`)) {
                    // ยิงคำขอไปหา DELETE API ของเซิร์ฟเวอร์
                    const deleteResponse = await fetch(`/api/transactions/${t_id}`, {
                        method: "DELETE"
                    });
                    const deleteResult = await deleteResponse.json();
                    
                    if (deleteResult.message === "done!") {
                        // อ่านค่าตัวคัดกรองปุ่มในปัจจุบันเพื่อทำการรีดึงประวัติได้ถูกต้อง
                        const activeType = document.querySelector(".tab-btn.active")?.dataset.filter || "all";
                        const activeCategory = document.querySelector(".category-pill.active")?.dataset.category || "all";
                        
                        // รีเฟรชยอดเงินคงเหลือและรายการธุรกรรมล่าสุดบนจอ
                        loadTransactions(activeType, activeCategory);
                        show_balance();
                    }
                }
            });

            bar_right.appendChild(deleteBtn);

            transaction_bar.appendChild(bar_left);
            transaction_bar.appendChild(bar_right);

            dateGroupContainer.appendChild(transaction_bar);
        });

        container.appendChild(dateGroupContainer);
    });

    // เรียกแปลงภาพเวกเตอร์ของ Lucide Icons เป็นรูปกราฟิก
    if (window.lucide) {
        lucide.createIcons();
    }
}

// ฟังก์ชันจัดรูปแบบคำแสดงผลหัวข้อวันที่ให้อ่านง่ายเป็นภาษาไทย
function formatDate(dateStr) {
    if (!dateStr || dateStr === "Unknown") return "ไม่ระบุวันที่";
    
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

    // ตรวจสอบเพื่อดึงคีย์เวิร์ด วันนี้ / เมื่อวาน
    if (dateStr === today) {
        return "Today (วันนี้)";
    } else if (dateStr === yesterday) {
        return "Yesterday (เมื่อวาน)";
    }

    // จัดรูปแบบวันที่ตามปฏิทินไทยมาตรฐาน
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    
    return d.toLocaleDateString("th-TH", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}