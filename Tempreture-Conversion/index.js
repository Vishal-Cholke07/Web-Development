const textbox =document.getElementById("textbox");
const tofahrenheit =document.getElementById("tofahrenheit");
const toCelcius =document.getElementById("toCelcius");
const result =document.getElementById("result");
let temp

function convert(){

    if(tofahrenheit.checked){
        temp = (textbox*1.8)+32
        result.textContent =  `${temp} `
    }
    else if(toCelcius){

    }
    else{
        result.textContent = "Select a conversion type."
    }

}