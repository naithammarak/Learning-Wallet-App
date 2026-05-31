import { tab_state } from "./script.js";

export async function loadTransactions(){
    
    const response = await fetch("/api/transactions");
    
    const data = await response.json();

    const container = document.getElementById("show-transactions");

    data.forEach( row => {
        const type = row[1];
        const amount =row[2];
        const category = row[3];
        const date = row[4];
        const note = row[5];

        const filter_type = tab_state();
        if (filter_type === "income"){
            const hide_transactions = document.getElementById("transactions-bar");
            
        }

        

        const transaction_bar = document.createElement("div");
        transaction_bar.classList.add("transaction-bar",type);
        

        const bar_left = document.createElement("div");
        bar_left.classList.add("bar-left");

        const bar_icon = document.createElement("div");
        bar_icon.classList.add("bar-icon",type);

        const bar_details = document.createElement("div");
        bar_details.classList.add("bar-details");


        const bar_header = document.createElement("div");
        bar_header.classList.add("bar-header");

        const bar_time = document.createElement("span");
        bar_time.classList.add("bar-time");

        const bar_note = document.createElement("span");
        bar_note.classList.add("bar-note");

        const bar_right = document.createElement("div");
        bar_right.classList.add("bar-right");

        const bar_amount = document.createElement("span");
        bar_amount.classList.add("bar-amount");



        
        
        
       

        const isIncome = type === "income";

        bar_amount.textContent = `${isIncome ? "+" : "-"} ฿${amount}`;

        const icon = document.createElement("i");
        icon.setAttribute("data-lucide",isIncome ? "arrow-up-right" : "arrow-down-left");
        bar_icon.appendChild(icon);
        
        const bar_header_category = document.createElement("span");
        bar_header_category.classList.add("bar-category")

        const bar_type = document.createElement("span");
        bar_type.classList.add("bar-type");



        


        bar_header_category.textContent = category;
        bar_type.textContent = `(${type})`;
        bar_time.textContent = date;
        
 
        bar_right.appendChild(bar_amount);

        bar_header.appendChild(bar_header_category);
        bar_header.appendChild(bar_type);
     
        bar_details.appendChild(bar_header);
        bar_details.appendChild(bar_time);
        if (note && note.trim() !== ""){
            bar_note.textContent = note.trim();
            bar_details.appendChild(bar_note);

        }
            
        
        
        bar_left.appendChild(bar_icon);
        bar_left.appendChild(bar_details);
        
        transaction_bar.appendChild(bar_left);
        transaction_bar.appendChild(bar_right);

        
        
        container.appendChild(transaction_bar);
        
    })

    if (window.lucide) {
    lucide.createIcons();
    }

    console.log("your data from server is :",data);

}