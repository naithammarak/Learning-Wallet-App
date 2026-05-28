async function loadTransactions(){
    
    const response = await fetch("/api/transactions");
    
    const data = await response.json();

    const container = document.getElementById("show-transactions");

    data.forEach( row => {
        const p = document.createElement("p");
        p.innerText = `${row[1]} | ${row[2]} บาท | หมวดหมู่ ${row[3]} | วันที่ ${row[4]} | note: ${row[5]}`;
        container.appendChild(p)
    })


    console.log("your data from server is :",data);

}

loadTransactions();