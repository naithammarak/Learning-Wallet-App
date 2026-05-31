export const add_transaction_send = async() => {

    const type = document.querySelector("input[name = 'type']:checked").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const note = document.getElementById("note").value;

    const response = await fetch("/api/add-transaction",{
        method : "POST",
        headers :{
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({
            "type" :type,
            "amount" : amount,
            "category" : category,
            "note" : note
        })

    });
    return response.json();

}
    
    