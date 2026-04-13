function gainAccessLevel(isPaid, plan) {
    if (isPaid == false) {
        return "blocked"
    }

    if (plan === "premium") {
        return "full"
    } else if (plan === "basic") {
        return "limited"
    }

}

function verify() {
    
    const textPayment = document.getElementById("input-pay").value.toLowerCase();
    const isPaid = (textPayment === "true");
    const plan = document.getElementById("input-plan").value.toLowerCase();

    const result = gainAccessLevel(isPaid, plan);

    document.getElementById("resultado-acceso").innerText = "Your access level is: " + result;
}
        
   