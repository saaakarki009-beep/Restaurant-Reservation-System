// ===========================
// Register User
// ===========================

function registerUser(event){

    event.preventDefault();

    let fullname=document.getElementById("fullname").value.trim();
    let contact=document.getElementById("contact").value.trim();
    let username=document.getElementById("username").value.trim();
    let password=document.getElementById("password").value;
    let confirmPassword=document.getElementById("confirmPassword").value;

    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern=/^[0-9]{10}$/;

    if(fullname==""){
        alert("Please enter Full Name.");
        return;
    }

    if(!emailPattern.test(contact) && !phonePattern.test(contact)){
        alert("Enter a valid Email or 10-digit Phone Number.");
        return;
    }

    if(username==""){
        alert("Please enter Username.");
        return;
    }

    if(password.length<6){
        alert("Password must be at least 6 characters.");
        return;
    }

    if(password!==confirmPassword){
        alert("Passwords do not match.");
        return;
    }

    let users=JSON.parse(localStorage.getItem("users")) || [];

    let exists=users.find(user=>user.username===username || user.contact===contact);

    if(exists){
        alert("Username or Email/Phone already exists.");
        return;
    }

    users.push({

        fullname:fullname,

        contact:contact,

        username:username,

        password:password

    });

    localStorage.setItem("users",JSON.stringify(users));

    alert("Registration Successful!");

    window.location.href="login.html";

}

// ===========================
// Login User
// ===========================

function loginUser(event){

    event.preventDefault();

    let username=document.getElementById("username").value.trim();
    let password=document.getElementById("password").value;

    let users=JSON.parse(localStorage.getItem("users")) || [];

    let user=users.find(u=>u.username===username && u.password===password);

    if(user){

        localStorage.setItem("loggedInUser",user.username);

        alert("Login Successful!");

        window.location.href="index.html";

    }

    else{

        alert("Invalid Username or Password");

    }

}