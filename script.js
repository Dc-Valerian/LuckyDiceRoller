const diceCount = document.getElementById("diceCount");
const rollBtn = document.getElementById("rollBtn");
const clearBtn = document.getElementById("clearBtn");
const diceContainer = document.getElementById("diceContainer");

function rollDice() {
  const count = Number(diceCount.value);

  diceContainer.innerHTML = "";

  if (isNaN(count) || count <= 0) {
    alert("Please enter a valid Number of Dice");
    return;
  }

  for (let i = 1; i <= count; i++) {
    const dice = document.createElement("div");
    dice.classList.add("dice");
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    dice.textContent = randomNumber;
    diceContainer.appendChild(dice);
  }
}

function clearDice() {
  diceContainer.innerHTML = "";
  diceCount.value = "";
}

rollBtn.addEventListener("click", rollDice);
clearBtn.addEventListener("click", clearDice);
