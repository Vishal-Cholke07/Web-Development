let username;
let password;

document.getElementById("mySubmit").onclick = function(){
    username = document.getElementById("mytext").value;
    password = document.getElementById("mypass").value;
    document.getElementById("myH1").textContent = `Hello ${username}`;
}