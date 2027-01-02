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
}

const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(passwordLength, 
                                    includeLowercase,
                                    includeUppercase, 
                                    includeNumbers,
                                    includeSymbols);

console.log(`Generated Password : ${password}`);