function data() {
    var phone = document.getElementById("phonenumber").value;
    var pass = document.getElementById("password").value;
    document.getElementById("output").innerHTML = "Phone/email: " + phone;
    document.getElementById("output2").innerHTML = "Password: " + pass;
    console.log("Phone/Email: " + phone);
    console.log("Password: " + pass);
    if (phone === "" || pass === "") {
        alert("Please fill in all fields.");
    } else if (phone === phone && pass === pass) {
        alert("Login successful!");
    }
}
