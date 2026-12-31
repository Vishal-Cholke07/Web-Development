const myCheckbox = document.getElementById("myCheckbox");
const genderMale = document.getElementById("genderMale");
const gendrFemale = document.getElementById("gendrFemale");
const genderNon = document.getElementById("genderNon");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const genderRes = document.getElementById("genderRes");

mySubmit.onclick = function(){
    if(myCheckbox.checked){
        subResult.textContent = `You are subscribed`;
    }else{
        subResult.textContent = `You are Not subscribed`;
    }

    if(genderMale.checked){
        genderRes.textContent = `You are Male`;
    }
    else if(genderFemale.checked){
        genderRes.textContent = `You are Female`;
    }
    else if(genderNon.checked){
        genderRes.textContent = `Prefer Not to Say`;
    }
    else{
        genderRes.textContent = `Select atleast one option`;
    }
}