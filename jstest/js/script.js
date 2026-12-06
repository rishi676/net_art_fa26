// ===== VARIABLES =====
// "let" because mana will change. "const" for things that stay the same.
let mana = 0;
const maxMana = 10;

// Grab elements from the HTML page using their ids
const button = document.querySelector("#spell");
const countText = document.querySelector("#count");
const message = document.querySelector("#message");


// ===== FUNCTION =====
// Each time this runs, mana goes up by 1 and the page changes.
function castSpell() {
  // When mana is full, the next click starts over at 0
  if (mana === maxMana) {
    mana = 0;
  } else {
    mana = mana + 1;
  }

  // 1. Change the number on the page
  countText.textContent = mana;

  // 2. Change the background color: hue goes from 220 (blue) down to 45 (gold),
  //    and lightness goes from 25% (dark) up to 65% (bright)
  const hue = 220 - mana * 17.5;
  const lightness = 25 + mana * 4;
  document.body.style.background = "hsl(" + hue + ", 70%, " + lightness + "%)";

  // 3. Change the message
  if (mana === 0) {
    message.textContent = "Your mana is empty.";
    document.body.classList.remove("full");
  } else if (mana < maxMana) {
    message.textContent = "Charging... keep casting!";
  } else {
    message.textContent = "Mana full! You are glowing.";
    document.body.classList.add("full");
  }
}


// ===== EVENT LISTENERS =====
// Run castSpell() when the button is clicked
button.addEventListener("click", castSpell);

// Also run castSpell() when the space bar is pressed
document.addEventListener("keydown", function (event) {
  // Skip this if the button is focused, because a focused button already "clicks" on space
  if (event.code === "Space" && document.activeElement !== button) {
    event.preventDefault();   // stops the page from scrolling down
    castSpell();
  }
});
