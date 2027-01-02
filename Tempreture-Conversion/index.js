const textbox =document.getElementById("textbox");
const tofahrenheit =document.getElementById("tofahrenheit");
const toCelcius =document.getElementById("toCelcius");
const result =document.getElementById("result");
let temp

function convert(){

    if(tofahrenheit.checked){
        temp = (textbox*1.8)+32 ;
        result.textContent =  `${temp} °C`;
    }
    else if(toCelcius){
        temp = (textbox -32)*5/9;
        result.textContent =  `${temp} °F`
    }
    else{
        result.textContent = "Select a conversion type."
    }

}