const textbox =document.getElementById("textbox");
const tofahrenheit =document.getElementById("tofahrenheit");
const toCelcius =document.getElementById("toCelcius");
const result = document.getElementById("result");
let temp;

function convert(){

    if(tofahrenheit.checked){
        temp = Number(textbox.value) * 9/5 +32;
        result.textContent = `${temp.toFixed(1)} ºF`;
    }
    else if(toCelcius.checked){
        temp = Number((textbox.value) - 32) * 5/9;
        result.textContent = `${temp.toFixed(1)} ºC`;
    }
    else{
        result.textContent = "Select a conversion type.";
    }

}