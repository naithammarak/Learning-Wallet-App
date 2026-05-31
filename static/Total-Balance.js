export const show_balance = async () => {
    const response = await fetch('/api/total-balance');
    const data = await response.json();
    const balance = data.total_balance;
    const income = data.total_income;
    const expense = data.total_expense;



    document.getElementById("card-total-balance").textContent = `฿ ${balance.toFixed(2)}`;
    console.log("your balance is :",balance);

    document.getElementById("stat-income-val").textContent = `${income.toFixed(2)}`
    console.log("your total income is :",income);

    document.getElementById("stat-expense-val").textContent = `${expense.toFixed(2)}`
    console.log("your total expense is :",expense);

}