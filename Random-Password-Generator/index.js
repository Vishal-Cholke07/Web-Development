// Random Password Generator

function generatePassword(passwordLength , includeLowercase ,includeUppercase , includeNumbers ,includeSymbols){
    const lowecaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_.";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowecaseChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    if (length <= 0){
        return `(Password Length must be atleast 1)`;
    }
    if(allowedChars.length === 0){
        return `(Atleast one set of charecters need to be selected)`;
    }

    return ``;
}

const passwordLength = 12;
const includeLowercase = false;
const includeUppercase = false;
const includeNumbers = false;
const includeSymbols = false;

const password = generatePassword(passwordLength, 
                                    includeLowercase,
                                    includeUppercase, 
                                    includeNumbers,
                                    includeSymbols);

console.log(`Generated Password : ${password}`);