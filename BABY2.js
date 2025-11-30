// Made by 1vanbrav0
// Variables
let mobileMediaQuery = window.matchMedia("(max-width: 400px)");
let tabletMediaQuery = window.matchMedia("(min-width: 400px) and (max-width: 600px)");
const notes = document.querySelectorAll(".js-note");

// Function that resets the size of the notes.
function resetNotes() {
  notes.forEach(note => {
    if (note.classList.contains("active")) {
      note.classList.remove("active");
      gsap.set(note, {
        height: "30%",
        clearProps: "all"
      });
    }
  });
}

// Function that enables all the notes.
function enableNotes() {
  gsap.to(".js-envelop-content", {
    height: "110%",
    duration: 0.5
  });

  notes.forEach((note, index) => {
    note.addEventListener("click", function() {
      if (this.classList.contains("active")) {
        this.classList.remove("active");
        gsap.set(this, {
          height: "30%",
          clearProps: "all"
        });
      } else {
        resetNotes();
        this.classList.add("active");
        
        let height;
        if (mobileMediaQuery.matches) {
          height = 125 + 40 * index + "%";
        } else if (tabletMediaQuery.matches) {
          height = 80 + 21 * index + "%";
        } else {
          height = 70 + 20 * index + "%";
        }
        
        gsap.set(this, { height: height });
      }
    });
  });
}

// Function that sets up the up paper of the envelope.
function setupUpPaper() {
  const arr = [0, 0, 100, 0, 50, 61];
  gsap.set(".js-up-paper", {
    bottom: "97%",
    rotation: 180,
    zIndex: 200,
    clipPath: `polygon(${arr[0]}% ${arr[1]}%, ${arr[2]}% ${arr[3]}%, ${arr[4]}% ${arr[5]}%)`,
    onComplete: enableNotes
  });
}

// Function that starts the up paper transition.
function startEnvelopeTransition() {
  gsap.to(".js-up-paper", {
    bottom: "1%",
    duration: 0.25,
    onComplete: setupUpPaper
  });
  
  const upPaper = document.querySelector(".js-up-paper");
  upPaper.removeEventListener("click", startEnvelopeTransition);
  upPaper.classList.remove("cursor");
}

// Function that allows cutting the sticker.
function cutSticker() {
  gsap.set(".js-sticker", { width: "20%", left: "-80%" });
  document.body.classList.remove("scissors");
  
  const sticker = document.querySelector(".js-sticker");
  sticker.removeEventListener("click", cutSticker);
  
  const upPaper = document.querySelector(".js-up-paper");
  upPaper.addEventListener("click", startEnvelopeTransition);
  upPaper.classList.add("cursor");
}

// Initialize event listeners
document.querySelector(".js-sticker").addEventListener("click", cutSticker);

// Handle window resize
window.addEventListener("resize", function() {
  resetNotes();
});

// Handle media query changes
mobileMediaQuery.addListener(resetNotes);
tabletMediaQuery.addListener(resetNotes);

