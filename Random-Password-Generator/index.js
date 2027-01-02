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

    if (passwordLength <= 0){
        return `(Password Length must be atleast 1)`;
    }
    if(allowedChars.length === 0){
        return `(Atleast one set of charecters need to be selected)`;
    }

    for (let i = 0; i<passwordLength; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return password;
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