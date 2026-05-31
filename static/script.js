import { loadTransactions } from "./Load-Transactions.js";
import { show_balance } from "./Total-Balance.js"
import { add_transaction_send} from "./Add-Transaction.js";
loadTransactions();
show_balance();

const send_btn = document.getElementById("transaction-form");

send_btn.addEventListener("submit", async (event) => {
    event.preventDefault();

    const result = await add_transaction_send();

    if (result.message === "done!"){
        send_btn.reset();
        const container = document.getElementById("show-transactions");
        container.innerHTML = "";
        loadTransactions();
        show_balance();
    }
});

export const tab_state = () => {
    const filter_tab = document.querySelectorAll(".tab-btn");

    filter_tab.forEach(button => {
        button.addEventListener("click",(event)=> {
            const filterType = event.currentTarget.dataset.filter;

        });
    });
};


