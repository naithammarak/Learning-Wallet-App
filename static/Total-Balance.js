/**
 * ==========================================================================
 * ระบบจัดการและอัปเดตยอดคงเหลือหลัก (Balance Calculator Module)
 * ==========================================================================
 * โมดูลนี้ทำหน้าที่ดึงผลการคำนวณยอดเงินรวม (รายรับ, รายจ่าย, คงเหลือสุทธิ) จาก API 
 * และนำมาอัปเดตแสดงผลบนกล่องกระปุกออมสินหมูทองคำและวิจิทแสดงผลสถิติแบบ Real-time
 */

// ฟังก์ชันดึงยอดเงินรวมและสถิติจากเซิร์ฟเวอร์หลังบ้าน
export const show_balance = async () => {
    // ส่งคำขอแบบ GET ไปยัง API /api/total-balance
    const response = await fetch('/api/total-balance');
    const data = await response.json();
    
    // ดึงค่าผลลัพธ์การคำนวณแยกตามตัวแปร
    const balance = data.total_balance;
    const income = data.total_income;
    const expense = data.total_expense;

    // 1. อัปเดตตัวเลขแสดงผลยอดเงินรวมคงเหลือหลัก บนกระปุกออมสินหมูทองคำ
    const totalBalanceEl = document.getElementById("card-total-balance");
    if (totalBalanceEl) {
        totalBalanceEl.textContent = `฿ ${balance.toFixed(2)}`;
    }
    console.log("ยอดเงินคงเหลือสุทธิปัจจุบัน :", balance);

    // 2. อัปเดตตัวเลขสถิติยอดรายรับรวม (Total Income)
    const statIncomeEl = document.getElementById("stat-income-val");
    if (statIncomeEl) {
        statIncomeEl.textContent = `฿ ${income.toFixed(2)}`;
    }
    console.log("ยอดรายรับรวมทั้งหมด :", income);

    // 3. อัปเดตตัวเลขสถิติยอดรายจ่ายรวม (Total Expense)
    const statExpenseEl = document.getElementById("stat-expense-val");
    if (statExpenseEl) {
        statExpenseEl.textContent = `฿ ${expense.toFixed(2)}`;
    }
    console.log("ยอดรายจ่ายรวมทั้งหมด :", expense);
};