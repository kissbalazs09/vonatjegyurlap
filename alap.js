function rendel(event){
    event.preventDefault()
    //alert("Hello")
    let ar = 18000
    if (document.getElementById("diak").checked)
        ar = 1945
    let db = document.getElementById("db").value
    ar = ar * db

    document.getElementById("kiiras").innerHTML = `
        <div>Megrendelő neve: ${document.getElementById("nev").value}</div>
        <div>Fizetendő összeg: ${ar} Ft</div>
    `
}

