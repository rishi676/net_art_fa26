// =======================================================
// Log In to Elsewhere — script.js
// The page switches between two identities:
//   "office" = a boring work badge
//   "realm"  = a fantasy game character
// =======================================================

// 1. Grab the elements we need from the page
const body = document.body;
const button = document.querySelector("#toggle");
const card = document.querySelector("#card");
const sparkleBox = document.querySelector("#sparkles");

// Every element that has a "data-office" attribute is text that will change
const changingText = document.querySelectorAll("[data-office]");


// 2. A function that switches the whole page to one mode
function setMode(mode) {
  // Swap the class on <body>. The CSS file styles each class differently.
  body.classList.remove("office", "realm");
  body.classList.add(mode);

  // Swap every piece of text to the version for this mode.
  // element.dataset.office reads data-office="...", dataset.realm reads data-realm="..."
  changingText.forEach(function (element) {
    element.textContent = element.dataset[mode];
  });

  // Make the card do a flip animation (the "flip" class is removed after it finishes)
  card.classList.add("flip");
  setTimeout(function () {
    card.classList.remove("flip");
  }, 700);

  // Sparkles only exist in the fantasy realm
  if (mode === "realm") {
    makeSparkles(40);
  } else {
    sparkleBox.innerHTML = "";
  }
}


// 3. Create a bunch of little sparkles at random spots on the screen
function makeSparkles(howMany) {
  sparkleBox.innerHTML = ""; // clear old ones first

  for (let i = 0; i < howMany; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";

    // Math.random() gives a number between 0 and 1
    s.style.left = Math.random() * 100 + "vw";
    s.style.top = Math.random() * 100 + "vh";
    s.style.animationDelay = Math.random() * 4 + "s";
    s.style.animationDuration = 3 + Math.random() * 4 + "s";

    sparkleBox.appendChild(s);
  }
}


// 4. User interaction #1: clicking the button flips between the two identities
button.addEventListener("click", function () {
  if (body.classList.contains("office")) {
    setMode("realm");
  } else {
    setMode("office");
  }
});


// 5. User interaction #2: the keyboard
//    Escape always sends you back to work.
//    (Enter already clicks the button when it's focused, so we don't need code for it.)
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && body.classList.contains("realm")) {
    setMode("office");
  }
});


// 6. User interaction #3: hovering over the badge at work makes it "glitch",
//    a hint that another identity is hiding underneath.
//    (The glitch itself is a CSS animation on the "glitch" class.)
card.addEventListener("mouseenter", function () {
  if (body.classList.contains("office")) {
    card.classList.add("glitch");
  }
});
card.addEventListener("mouseleave", function () {
  card.classList.remove("glitch");
});
