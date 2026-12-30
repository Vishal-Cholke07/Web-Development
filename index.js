let radius;
let circumference;
const PI = 3.14159;

document.getElementById("mySubmit").onclick = function(){
    radius = document.getElementById("mytext").value;
    radius = Number(radius)
    circumference = 2 * PI * radius ;
    document.getElementById("myH3").textContent = circumference;
}