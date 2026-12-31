
const dice = document.getElementById("dice");
const diceNumber = document.getElementById("diceNumber");
const rollBtn = document.getElementById("rollBtn");
const result = document.getElementById("result");

rollBtn.addEventListener("click", () => {

    // Generate random number between 1 and 6
    const randomNumber = Math.floor(Math.random() * 6) + 1;

    // Restart animation
    dice.classList.remove("rolling");

    // Force browser to restart animation
    void dice.offsetWidth;

    dice.classList.add("rolling");

    // Display number after animation
    setTimeout(() => {
        diceNumber.textContent = randomNumber;
        result.textContent = `You rolled: ${randomNumber}`;
        dice.classList.remove("rolling");
    }, 800);

});
