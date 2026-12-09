const pageData = {
   pyramid: {
       header: "Bass Pro Pyramid",
       title: "About the Pyramid",
       text: "<p>Write your Bass Pro Pyramid description here...</p>",
       image: "pyramid.jpg",
       alt: "Bass Pro Shops Pyramid"
   },
   olive: {
       header: "Olive Garden",
       title: "Unlimited Breadsticks",
       text: "<p>Write your Olive Garden description here...</p>",
       image: "olive-garden.jpg",
       alt: "Olive Garden breadsticks"
   },
   ranch: {
       header: "Lazy 5 Ranch",
       title: "About Lazy 5 Ranch",
       text: "<p>Write your Lazy 5 Ranch description here...</p>",
       image: "ranch.jpg",
       alt: "Animals at Lazy 5 Ranch"
   },
   statue: {
       header: "Buc-ee's Statue",
       title: "All Hail the Beaver",
       text: "<p>Write your Buc-ee's Statue description here...</p>",
       image: "bucees.jpg",
       alt: "Buc-ee's Beaver Statue"
   },
   lighthouse: {
       header: "Strollo’s Lighthouse",
       title: "About Strollo's Lighthouse",
       text: "<p>Write your Strollo's Lighthouse description here...</p>",
       image: "lighthouse.jpg",
       alt: "Strollo's Lighthouse"
   },
   pirates: {
       header: "Disneyland’s Pirates of the Caribbean",
       title: "Dead Men Tell No Tales",
       text: "<p>Write your Pirates description here...</p>",
       image: "pirates.jpg",
       alt: "Pirates of the Caribbean ride"
   },
   rhode: {
       header: "Entire State of Rhode Island",
       title: "The Ocean State",
       text: "<p>Write your Rhode Island description here...</p>",
       image: "rhode-island.jpg",
       alt: "Map of Rhode Island"
   },
   wonder: {
       header: "I Wonder…",
       title: "Deep Thoughts",
       text: "<p>Write your I Wonder description here...</p>",
       image: "wonder.jpg",
       alt: "I Wonder graphic"
   }
};

function updatePageContent(pageKey) {
   const selectedContent = pageData[pageKey];
   if (!selectedContent) return;

   // 1. Swap header and text content
   document.getElementById("page-header").textContent = selectedContent.header;
  
   document.getElementById("dynamic-text").innerHTML = `
       <h2>${selectedContent.title}</h2>
       ${selectedContent.text}
   `;

   // 2. Swap the image and alt text
   const pageImg = document.getElementById("page-image");
   if (pageImg && selectedContent.image) {
       pageImg.src = selectedContent.image;
       pageImg.alt = selectedContent.alt || selectedContent.header;
   }

   // 3. Play music & show control buttons ONLY on Bass Pro Pyramid
   const pyramidAudio = document.getElementById("pyramid-audio");
   const audioBtn = document.getElementById("audio-toggle-btn");
   const gameBtn = document.getElementById("game-toggle-btn");
   const puzzleBox = document.getElementById("pyramid-puzzle-box");

   if (pageKey === "pyramid") {
       if (gameBtn) {
           gameBtn.style.display = "inline-block";
           gameBtn.textContent = "🧩 Play Puzzle";
       }
       if (puzzleBox) {
           puzzleBox.style.display = "none";
       }
       if (pyramidAudio && audioBtn) {
           audioBtn.style.display = "inline-block";
           pyramidAudio.currentTime = 0;
           pyramidAudio.volume = 0.5;
           pyramidAudio.play()
               .then(() => {
                   audioBtn.textContent = "⏸ Pause Music";
               })
               .catch(() => {
                   audioBtn.textContent = "▶ Play Music";
               });
       }
   } else {
       if (gameBtn) gameBtn.style.display = "none";
       if (puzzleBox) puzzleBox.style.display = "none";
       if (audioBtn) audioBtn.style.display = "none";
       if (pyramidAudio) {
           pyramidAudio.pause();
           pyramidAudio.currentTime = 0;
       }
   }

   // 4. Trigger special animation ONLY when "I Wonder…" is clicked & scroll to top
   const mainContent = document.querySelector(".main-content");
   if (mainContent) {
       mainContent.classList.remove("wonder-animation");
       void mainContent.offsetWidth;

       if (pageKey === "wonder") {
           mainContent.classList.add("wonder-animation");
       }
       mainContent.scrollTop = 0;
   }

   // 5. Clear active highlight from all sidebar buttons
   const buttons = document.querySelectorAll(".nav-btn");
   buttons.forEach(btn => btn.classList.remove("active"));

   // 6. Highlight the clicked button
   const activeTargetBtn = document.getElementById(`btn-${pageKey}`);
   if (activeTargetBtn) {
       activeTargetBtn.classList.add("active");
   }
}

// Opens or closes the Sliding Puzzle inline below the Bass Pro Pyramid text
function togglePyramidGame() {
   const puzzleBox = document.getElementById("pyramid-puzzle-box");
   const gameBtn = document.getElementById("game-toggle-btn");
   if (!puzzleBox || !gameBtn) return;

   if (puzzleBox.style.display === "none") {
       puzzleBox.style.display = "flex";
       gameBtn.textContent = "✖ Close Puzzle";
       initPyramidPuzzle();
       puzzleBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
   } else {
       puzzleBox.style.display = "none";
       gameBtn.textContent = "🧩 Play Puzzle";
   }
}

// Toggles Play/Pause when the visitor clicks the music button
function togglePyramidAudio() {
   const pyramidAudio = document.getElementById("pyramid-audio");
   const audioBtn = document.getElementById("audio-toggle-btn");
   if (!pyramidAudio || !audioBtn) return;

   if (pyramidAudio.paused) {
       pyramidAudio.play();
       audioBtn.textContent = "⏸ Pause Music";
   } else {
       pyramidAudio.pause();
       audioBtn.textContent = "▶ Play Music";
   }
}

/**
* Restores everything back to the original starter view
*/
function resetToHome() {
   document.getElementById("page-header").textContent = "The Council (us) Has Decided…Here Are Your New World Wonders!";
  
   document.getElementById("dynamic-text").innerHTML = `
       <h2>What is a wonder</h2>
       <p>Wow I’m talking about a wonder...</p>
       <p style="margin-top: 15px;">Wow you’re talking about a wonder.</p>
   `;

   const pageImg = document.getElementById("page-image");
   if (pageImg) {
       pageImg.src = "peabody.jpg";
       pageImg.alt = "Mr. Peabody and Sherman";
   }

   const pyramidAudio = document.getElementById("pyramid-audio");
   const audioBtn = document.getElementById("audio-toggle-btn");
   const gameBtn = document.getElementById("game-toggle-btn");
   const puzzleBox = document.getElementById("pyramid-puzzle-box");

   if (audioBtn) audioBtn.style.display = "none";
   if (gameBtn) gameBtn.style.display = "none";
   if (puzzleBox) puzzleBox.style.display = "none";
   if (pyramidAudio) {
       pyramidAudio.pause();
       pyramidAudio.currentTime = 0;
   }

   const mainContent = document.querySelector(".main-content");
   if (mainContent) {
       mainContent.classList.remove("wonder-animation");
       mainContent.scrollTop = 0;
   }

   const buttons = document.querySelectorAll(".nav-btn");
   buttons.forEach(btn => btn.classList.remove("active"));
}

/**
* Enlarges the sidebar map in a pop-up modal
*/
function openImageModal(imgSrc) {
   const modal = document.getElementById("image-modal");
   const modalImg = document.getElementById("modal-img");
   if (modal && modalImg) {
       modalImg.src = imgSrc;
       modal.classList.add("open");
   }
}

/**
* Closes the enlarged pop-up map
*/
function closeImageModal() {
   const modal = document.getElementById("image-modal");
   const modalImg = document.getElementById("modal-img");
   if (modal) {
       modal.classList.remove("open");
       if (modalImg) modalImg.src = "";
   }
}

document.addEventListener("keydown", function(event) {
   if (event.key === "Escape") {
       closeImageModal();
   }
});

/* ===== Bass Pro Pyramid Sliding Puzzle Logic ===== */
let puzzleSize = 3;
let puzzleTiles = new Array();
let puzzleEmptyIdx = 8;
let puzzleMoves = 0;

function setPuzzleSize(newSize) {
   puzzleSize = newSize;
   document.querySelectorAll(".puzzle-btn").forEach(btn => btn.classList.remove("active-diff"));
   const activeBtn = document.getElementById("diff-" + newSize);
   if (activeBtn) activeBtn.classList.add("active-diff");
   initPyramidPuzzle();
}

function getPuzzleNeighbors(idx) {
   const r = Math.floor(idx / puzzleSize);
   const c = idx % puzzleSize;
   const list = new Array();
   if (r > 0) list.push(idx - puzzleSize);
   if (r < puzzleSize - 1) list.push(idx + puzzleSize);
   if (c > 0) list.push(idx - 1);
   if (c < puzzleSize - 1) list.push(idx + 1);
   return list;
}

function initPyramidPuzzle() {
   const total = puzzleSize * puzzleSize;
   puzzleTiles = new Array();
   for (let i = 1; i < total; i++) {
       puzzleTiles.push(i);
   }
   puzzleTiles.push(0);
   puzzleEmptyIdx = total - 1;
   puzzleMoves = 0;

   // Shuffle using valid sliding moves so the puzzle is always 100% solvable
   const shuffles = puzzleSize * puzzleSize * 35;
   for (let s = 0; s < shuffles; s++) {
       const neighbors = getPuzzleNeighbors(puzzleEmptyIdx);
       const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
       const swap = puzzleTiles[puzzleEmptyIdx];
       puzzleTiles[puzzleEmptyIdx] = puzzleTiles[pick];
       puzzleTiles[pick] = swap;
       puzzleEmptyIdx = pick;
   }

   const winMsg = document.getElementById("puzzle-win-msg");
   if (winMsg) winMsg.style.display = "none";
   renderPyramidPuzzle();
}

function slidePuzzleTile(idx) {
   if (!getPuzzleNeighbors(puzzleEmptyIdx).includes(idx)) return;
   const swap = puzzleTiles[puzzleEmptyIdx];
   puzzleTiles[puzzleEmptyIdx] = puzzleTiles[idx];
   puzzleTiles[idx] = swap;
   puzzleEmptyIdx = idx;
   puzzleMoves++;
   renderPyramidPuzzle();

   // Check if solved
   let solved = true;
   for (let i = 0; i < puzzleTiles.length - 1; i++) {
       if (puzzleTiles[i] !== i + 1) {
           solved = false;
           break;
       }
   }
   if (solved) {
const winMsg = document.getElementById("puzzle-win-msg");
if (winMsg) winMsg.style.display = "block";
}
}

function renderPyramidPuzzle() {
const board = document.getElementById("puzzle-board");
const movesEl = document.getElementById("puzzle-moves");
if (!board) return;
if (movesEl) movesEl.textContent = "Moves: " + puzzleMoves;
board.style.gridTemplateColumns = repeat(${puzzleSize}, 1fr);
board.style.gridTemplateRows = repeat(${puzzleSize}, 1fr);
board.innerHTML = "";
for (let i = 0; i < puzzleTiles.length; i++) {
const val = puzzleTiles[i];
const tile = document.createElement("div");
if (val === 0) {
tile.className = "puzzle-tile empty-tile";
} else {
tile.className = "puzzle-tile";
const pieceIdx = val - 1;
const row = Math.floor(pieceIdx / puzzleSize);
const col = pieceIdx % puzzleSize;
const xPct = (col / (puzzleSize - 1)) * 100;
const yPct = (row / (puzzleSize - 1)) * 100;
tile.style.backgroundSize = ${puzzleSize * 100}% ${puzzleSize * 100}%;
tile.style.backgroundPosition = ${xPct}% ${yPct}%;
tile.onclick = () => slidePuzzleTile(i);
}
board.appendChild(tile);
}
}