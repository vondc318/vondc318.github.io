let keyDisplay = document.querySelector(".key-display");
let synth;


async function playSound(event) {
  await Tone.start();

  if (!synth) {
    synth = new Tone.MonoSynth().toDestination();
  }

  let key = event.key.toLowerCase();

let newKey = document.createElement("div");
  newKey.className = "key-display";
  newKey.textContent = key;

let randomSize = Math.floor(Math.random() * (400 - 150 + 1)) + 100;

let randomX = Math.random() * (window.innerWidth - 300);
let randomY = Math.random() * (window.innerHeight - 300);

  newKey.style.fontSize = randomSize + "px";
  newKey.style.position = "absolute";
  newKey.style.left = randomX + "px";
  newKey.style.top = randomY + "px";

document.body.appendChild(newKey);

keyDisplay.style.display = "none";

setTimeout(() => {
    newKey.classList.add("fade-out");

    setTimeout(() => {
        newKey.remove();
    }, 600);

}, 1000);


  if (key === "a") {
    synth.triggerAttackRelease("C#2", "8n");
  }

  else if (key === "b") {
    synth.triggerAttackRelease("D4", "8n");
  }

  else if (key === "c") {
    synth.triggerAttackRelease("A4", "8n");
  }

  else if (key === "d") {
    synth.triggerAttackRelease("C5", "8n");
  }

  else if (key === "e") {
  synth.triggerAttackRelease("D5", "8n");
  }

   else if (key === "f") {
  synth.triggerAttackRelease("B2", "8n");
  }

   else if (key === "g") {
  synth.triggerAttackRelease("H2", "8n");
  }

   else if (key === "h") {
  synth.triggerAttackRelease("G4", "8n");
  }

   else if (key === "i") {
  synth.triggerAttackRelease("D#2", "8n");
  }

   else if (key === "j") {
  synth.triggerAttackRelease("H5", "8n");
  }

   else if (key === "k") {
  synth.triggerAttackRelease("B#4", "8n");
  }

   else if (key === "l") {
  synth.triggerAttackRelease("C#2", "8n");
  }

   else if (key === "m") {
  synth.triggerAttackRelease("D6", "8n");
  }

   else if (key === "n") {
  synth.triggerAttackRelease("F5", "8n");
  }

   else if (key === "o") {
  synth.triggerAttackRelease("E#3", "8n");
  }

   else if (key === "p") {
  synth.triggerAttackRelease("B5", "8n");
  }

   else if (key === "q") {
  synth.triggerAttackRelease("G2", "8n");
  }

   else if (key === "r") {
  synth.triggerAttackRelease("D#4", "8n");
  }

   else if (key === "s") {
  synth.triggerAttackRelease("E#2", "8n");
  }

   else if (key === "t") {
  synth.triggerAttackRelease("G#5", "8n");
  }

   else if (key === "u") {
  synth.triggerAttackRelease("A#6", "8n");
  }

   else if (key === "v") {
  synth.triggerAttackRelease("E2", "8n");
  }

   else if (key === "w") {
  synth.triggerAttackRelease("E6", "8n");
  }

     else if (key === "x") {
  synth.triggerAttackRelease("B#3", "8n");
  }

     else if (key === "y") {
  synth.triggerAttackRelease("D1", "8n");
  }

     else if (key === "z") {
  synth.triggerAttackRelease("D4", "8n");
  }

       else if (key === "z") {
  synth.triggerAttackRelease("D4", "8n");
  }

}

document.addEventListener("keydown", playSound);


