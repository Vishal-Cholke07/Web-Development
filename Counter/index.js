// Conunter Progarm

const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const IncreaseBtn = document.getElementById("IncreaseBtn");
const countLabel = document.getElementById("countLabel");

let count = 0;

IncreaseBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
}