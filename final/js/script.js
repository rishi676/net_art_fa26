// ============================================================
// Kingdom Quilt: The Knight's Quest
// The quilt is a map covered in fog. Each quest tile holds one
// scene of the story. Finish a scene and the next tile un-fogs.
// ============================================================


// ---------- 1. THE STORY ----------
// One entry per scene, in order. "act" decides which chapter it's in.
const scenes = [
  { act: 1, title: "The Vigil",
    text: "The Knight kneels behind his sword. The year MCDIII is written in gold behind him. The one he swore to protect is gone, and the field is quiet." },
  { act: 1, title: "The Oath",
    text: "He speaks to the empty field: he will find the place where the lost are kept. Nobody answers. He says it again anyway." },
  { act: 1, title: "The Armor",
    text: "He fastens every buckle, one by one. Armor is just grief you can wear. He stands up." },

  { act: 2, title: "The Road",
    text: "Days of walking. Then towers on the horizon, pale against the desert sky." },
  { act: 2, title: "The Castle on the Hill",
    text: "A harbor village sleeps below a castle. The gate is open, like it was waiting for him." },
  { act: 2, title: "The Keeper",
    text: "The keeper of the castle tells him the temple is above the clouds. \"You can't climb with a sword in your hand,\" she says." },

  { act: 3, title: "The Climb",
    text: "Past the clouds, the air is thin and bright. Every step, the armor gets heavier." },
  { act: 3, title: "The Dome",
    text: "A golden dome floats in the sky. It looks like the gold behind him on the day he knelt." },
  { act: 3, title: "Setting Down the Sword",
    text: "At the temple door, The Knight lays down his sword. Then his helmet. Then the rest. He walks in as himself." }
];

const actNames = { 1: "Act I · Grief", 2: "Act II · The Castle", 3: "Act III · The Sky Temple" };

// The solid tiles change color as the story moves: gold → purple
const threadColors = { 1: "#c9a227", 2: "#b8608f", 3: "#ae19bc" };


// ---------- 2. GRAB THE PIECES OF THE PAGE ----------
const tiles       = document.querySelectorAll(".tile");
const introPanel  = document.getElementById("intro");
const scenePanel  = document.getElementById("scene");
const endingPanel = document.getElementById("ending");

const sceneAct   = document.getElementById("scene-act");
const sceneTitle = document.getElementById("scene-title");
const sceneText  = document.getElementById("scene-text");
const sceneBtn   = document.getElementById("scene-btn");

const hudAct   = document.getElementById("hud-act");
const hudCount = document.getElementById("hud-count");

let currentScene = 1;   // which scene the player is up to (1 to 9)


// ---------- 3. SET UP THE MAP ----------
// Put a fog layer inside every tile, and a caption inside every quest tile.
tiles.forEach(function (tile) {
  const fog = document.createElement("div");
  fog.className = "fog";
  tile.appendChild(fog);

  if (tile.dataset.scene) {
    const caption = document.createElement("div");
    caption.className = "caption";
    caption.textContent = scenes[tile.dataset.scene - 1].title;
    tile.appendChild(caption);
  }
});

// Tell each tile's fog where the tile sits on the screen, so the cloud
// pattern continues smoothly from one tile into the next.
// (The fog layer starts 50% to the left and 20% above its tile, so we account for that.)
function lineUpClouds() {
  tiles.forEach(function (tile) {
    const fog = tile.querySelector(".fog");
    const x = -tile.offsetLeft + tile.offsetWidth * 0.5;
    const y = -tile.offsetTop  + tile.offsetHeight * 0.2;
    fog.style.setProperty("--fx", x + "px");
    fog.style.setProperty("--fy", y + "px");
  });
}
lineUpClouds();
window.addEventListener("resize", lineUpClouds);

// Helper: find the quest tile for a scene number
function getSceneTile(number) {
  return document.querySelector('.tile[data-scene="' + number + '"]');
}

// Make a tile glow so the player knows to click it next
function markNext(number) {
  const tile = getSceneTile(number);
  if (!tile) return;
  tile.classList.add("next");

  // Sprinkle 8 sparkles at random spots, each twinkling at its own time
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = (5 + Math.random() * 90) + "%";
    sparkle.style.top  = (5 + Math.random() * 90) + "%";
    sparkle.style.animationDelay = (Math.random() * 1.8) + "s";
    tile.appendChild(sparkle);
  }
}

// Remove the sparkles from a tile once its scene is finished
function removeSparkles(tile) {
  tile.querySelectorAll(".sparkle").forEach(function (sparkle) {
    sparkle.remove();
  });
}


// ---------- 4. CLICKING A TILE ----------
tiles.forEach(function (tile) {
  tile.addEventListener("click", function () {
    const number = Number(tile.dataset.scene);

    // Only the glowing tile (or one you already finished) opens a scene
    if (tile.classList.contains("next") || tile.classList.contains("done")) {
      openScene(number);
    }
  });
});

let openNumber = null;   // which scene is showing in the panel right now

function openScene(number) {
  const scene = scenes[number - 1];
  openNumber = number;

  sceneAct.textContent   = actNames[scene.act];
  sceneTitle.textContent = scene.title;
  sceneText.textContent  = scene.text;

  // The last scene gets a special button
  sceneBtn.textContent = (number === scenes.length) ? "Lay down the sword" : "Continue";

  scenePanel.classList.add("show");
}


// ---------- 5. FINISHING A SCENE ----------
sceneBtn.addEventListener("click", function () {
  scenePanel.classList.remove("show");

  // Re-reading an old scene doesn't move the story forward
  if (openNumber !== currentScene) return;

  // This tile is done: fog gone, glow off
  const tile = getSceneTile(currentScene);
  tile.classList.remove("next");
  tile.classList.add("done", "cleared");
  removeSparkles(tile);

  const finishedAct = scenes[currentScene - 1].act;
  currentScene = currentScene + 1;

  // Was that the very last scene? Then play the ending.
  if (currentScene > scenes.length) {
    playEnding();
    return;
  }

  // If we just moved into a new act, clear the rest of the old act's tiles
  const newAct = scenes[currentScene - 1].act;
  if (newAct !== finishedAct) {
    clearAct(finishedAct);
    document.body.style.setProperty("--thread", threadColors[newAct]);
  }

  markNext(currentScene);
  updateHud();
});

// Clear the fog from every tile that belongs to an act
function clearAct(act) {
  tiles.forEach(function (tile) {
    if (tile.dataset.act == act) tile.classList.add("cleared");
  });
}

function updateHud() {
  hudAct.textContent   = actNames[scenes[currentScene - 1].act];
  hudCount.textContent = "Scene " + currentScene + " / " + scenes.length;
}


// ---------- 6. THE ENDING ----------
// All fog clears, then the whole quilt fades away and only the sky temple is left.
// The CSS (body.ending) handles the light rays and the slow zoom.
function playEnding() {
  clearAct(3);
  addRisingLights();
  setTimeout(function () {
    document.body.classList.add("ending");
  }, 1500);
  // Wait until the rays have come in before showing the final message
  setTimeout(function () {
    endingPanel.classList.add("show");
  }, 6500);
}

// 40 golden specks that float up over the temple, each at its own speed
function addRisingLights() {
  const frame = document.querySelector(".temple-frame");
  for (let i = 0; i < 40; i++) {
    const speck = document.createElement("span");
    speck.className = "rise";
    speck.style.left = (Math.random() * 100) + "%";
    speck.style.animationDuration = (7 + Math.random() * 8) + "s";
    speck.style.animationDelay = (2 + Math.random() * 10) + "s";
    frame.appendChild(speck);
  }
}


// ---------- 7. START + REPLAY BUTTONS ----------
document.getElementById("start-btn").addEventListener("click", function () {
  introPanel.classList.remove("show");
  markNext(1);
});

document.getElementById("replay-btn").addEventListener("click", function () {
  location.reload();   // simplest way to reset everything
});
