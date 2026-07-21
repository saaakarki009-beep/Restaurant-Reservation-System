// Check login status


let currentUser =
localStorage.getItem("loggedInUser");



let loginLink =
document.getElementById("loginLink");


let registerLink =
document.getElementById("registerLink");


let userLink =
document.getElementById("userLink");




if(currentUser){



// Hide login/register

loginLink.style.display="none";

registerLink.style.display="none";



// Show user + logout

userLink.innerHTML = `


<a onclick="logout()">
Logout
</a>


`;



}

else{


// Not logged in


userLink.style.display="none";


}




function logout(){


localStorage.removeItem("loggedInUser");



alert("Logged out successfully");



window.location.href="login.html";


}