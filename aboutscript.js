function sendmail(){
    let parms = {
        name : document.getElementById("name").value,
        email : document.getElementById("email").value,
        message : document.getElementById("message").value,
        subject : document.getElementById("subject").value,   
        phone : document.getElementById("phone").value 
    }
    emailjs.send("service_uyjebwh","template_yz7esbc",parms).then(alert("Email Sent!!"))
}