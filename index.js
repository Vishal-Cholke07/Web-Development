let radius;
let circumference;


document.getElementById("mySubmit").onclick = function(){
    radius = document.getElementById("mytext").value;
    radius = Number(radius)
    circumference = 2 * Math.PI * radius ;
    document.getElementById("myH3").textContent = circumference;
}