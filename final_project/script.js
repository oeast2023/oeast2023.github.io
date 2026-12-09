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

    // 3. Show/Hide Music & Puzzle buttons ONLY on Bass Pro Pyramid
    const pyramidAudio = document.getElementById("pyramid-audio");
    const audioBtn = document.getElementById("audio-toggle-btn");
    const gameBtn = document.getElementById("game-toggle-btn");
    const gameWrapper = document.getElementById("pyramid-game-wrapper");

    if (pageKey === "pyramid") {
        if (gameBtn) {
            gameBtn.style.display = "inline-block";
            gameBtn.textContent = "🧩 Play Puzzle";
        }
        if (gameWrapper) {
            gameWrapper.style.display = "none";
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
        if (gameWrapper) gameWrapper.style.display = "none";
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

// Toggles the Sliding Puzzle inline below the Bass Pro Pyramid text
function togglePyramidGame() {
    const gameWrapper = document.getElementById("pyramid-game-wrapper");
    const gameBtn = document.getElementById("game-toggle-btn");
    if (!gameWrapper || !gameBtn) return;

    if (gameWrapper.style.display === "none") {
        gameWrapper.style.display = "flex";
        gameBtn.textContent = "✖ Close Puzzle";
        gameWrapper.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
        gameWrapper.style.display = "none";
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

    // Restore the original home image
    const pageImg = document.getElementById("page-image");
    if (pageImg) {
        pageImg.src = "peabody.jpg";
        pageImg.alt = "Mr. Peabody and Sherman";
    }

    // Hide the audio & puzzle controls and stop music when returning Home
    const pyramidAudio = document.getElementById("pyramid-audio");
    const audioBtn = document.getElementById("audio-toggle-btn");
    const gameBtn = document.getElementById("game-toggle-btn");
    const gameWrapper = document.getElementById("pyramid-game-wrapper");

    if (audioBtn) audioBtn.style.display = "none";
    if (gameBtn) gameBtn.style.display = "none";
    if (gameWrapper) gameWrapper.style.display = "none";
    if (pyramidAudio) {
        pyramidAudio.pause();
        pyramidAudio.currentTime = 0;
    }

    const mainContent = document.querySelector(".main-content");
    if (mainContent) {
        mainContent.classList.remove("wonder-animation");
        mainContent.scrollTop = 0;
    }

    // Remove active highlight from all buttons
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

// Allow pressing Escape to close the pop-up map
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeImageModal();
    }
});

/* ===== Sliding Puzzle Game Logic ===== */
(function () {
  "use strict";

  const LEVELS = {
    easy: 3,
    medium: 4,
    hard: 5,
  };

  const SHUFFLE_MOVES = {
    easy: 300,
    medium: 800,
    hard: 1500,
  };

const PUZZLE_IMAGES = new Array(
    // Easy
    "https://upload.wikimedia.org/wikipedia/commons/e/e0/Bass_Pro_Pyramid.png",
    "https://upload.wikimedia.org/wikipedia/commons/1/18/The_Pyramid_Memphis_Tennessee.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/3/30/Pyramid_Arena_Memphis_Tennessee.jpg",
    // Medium
    "https://upload.wikimedia.org/wikipedia/commons/b/ba/Bass_Pro_Shops_at_the_Pyramid_Memphis_TN.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/4c/Interior_of_Bass_Pro_Shops_at_the_Pyramid.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/a/af/Bass_Pro_Shops_Pyramid_Interior_Swamp.jpg",
    // Hard
    "https://upload.wikimedia.org/wikipedia/commons/6/6f/Memphis_Pyramid_at_Dusk.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/f/fe/Memphis_Pyramid_Night_Lights.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/0/07/Bass_Pro_Shops_Memphis_Pyramid_Aerial.jpg",
);

  const IMAGE_INDEX_BY_LEVEL = {
    easy: new Array(0, 1, 2),
    medium: new Array(3, 4, 5),
    hard: new Array(6, 7, 8)
  };

  let state = {
    level: "easy",
    size: 4,
    grid: new Array(),
    emptyIndex: 0,
    moves: 0,
    currentImageUrl: "",
  };

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => el.querySelectorAll(sel);

  function getNeighbors(index, size) {
    const n = size;
    const row = Math.floor(index / n);
    const col = index % n;
    const neighbors = new Array();
    if (row > 0) neighbors.push(index - n);
    if (row < n - 1) neighbors.push(index + n);
    if (col > 0) neighbors.push(index - 1);
Use code with caution.
if (col < n - 1) neighbors.push(index + 1);
return neighbors;
}
function createSolvablePuzzle(size) {
const n = size * size;
const grid = new Array();
for (let i = 1; i < n; i++) grid.push(i);
grid.push(0);
let emptyIndex = n - 1;
const movesCount = SHUFFLE_MOVES[state.level] || 500;
for (let i = 0; i < movesCount; i++) {
const neighbors = getNeighbors(emptyIndex, size);
const next = neighbors[Math.floor(Math.random() * neighbors.length)];
const temp = grid[emptyIndex];
grid[emptyIndex] = grid[next];
grid[next] = temp;
emptyIndex = next;
}
return { grid, emptyIndex };
}
function startNewGame() {
state.size = LEVELS[state.level];
const indices = IMAGE_INDEX_BY_LEVEL[state.level];
state.currentImageUrl = PUZZLE_IMAGES[indices[Math.floor(Math.random() * indices.length)]];
const result = createSolvablePuzzle(state.size);
state.grid = result.grid;
state.emptyIndex = result.emptyIndex;
state.moves = 0;
render();
$("#winOverlay").classList.add("hidden");
}
function isAdjacentToEmpty(index) {
return getNeighbors(state.emptyIndex, state.size).includes(index);
}
function moveTile(index) {
if (!isAdjacentToEmpty(index)) return;
const empty = state.emptyIndex;
const temp = state.grid[empty];
state.grid[empty] = state.grid[index];
state.grid[index] = temp;
state.emptyIndex = index;
state.moves += 1;
render();
if (checkWin()) {
$("#winMoves").textContent = "Moves: " + state.moves;
$("#winOverlay").classList.remove("hidden");
}
}
function checkWin() {
const n = state.grid.length;
for (let i = 0; i < n - 1; i++) {
if (state.grid[i] !== i + 1) return false;
}
return state.grid[n - 1] === 0;
}
function render() {
const board = $("#board");
const size = state.size;
board.className = "board size-" + size;
board.innerHTML = "";
const n = size * size;
for (let i = 0; i < n; i++) {
const value = state.grid[i];
const tile = document.createElement("div");
tile.className = "tile" + (value === 0 ? " empty" : " tile-image");
tile.dataset.index = i;
tile.setAttribute("role", "gridcell");
if (value !== 0) {
const pieceIndex = value - 1;
const row = Math.floor(pieceIndex / size);
const col = pieceIndex % size;
tile.style.backgroundImage = "url(" + state.currentImageUrl + ")";
tile.style.backgroundSize = size * 100 + "% " + size * 100 + "%";
tile.style.backgroundRepeat = "no-repeat";
if (size > 1) {
const xPct = (col / (size - 1)) * 100;
const yPct = (row / (size - 1)) * 100;
tile.style.backgroundPosition = xPct + "% " + yPct + "%";
} else {
tile.style.backgroundPosition = "0% 0%";
}
tile.addEventListener("click", () => moveTile(i));
}
board.appendChild(tile);
}
$("#moves").textContent = "Moves: " + state.moves;
}
function startGame(level) {
state.level = level;
state.size = LEVELS[level];
$("#levelScreen").classList.add("hidden");
$("#gameScreen").classList.remove("hidden");
$("#levelBadge").textContent = level.charAt(0).toUpperCase() + level.slice(1);
startNewGame();
}
function goToLevelScreen() {
$("#gameScreen").classList.add("hidden");
$("#winOverlay").classList.add("hidden");
$("#levelScreen").classList.remove("hidden");
}
document.addEventListener("DOMContentLoaded", () => {
$$(".level-btn").forEach((btn) => {
btn.addEventListener("click", () => startGame(btn.dataset.level));
});
$("#newGameBtn").addEventListener("click", startNewGame);
$("#changeLevelBtn").addEventListener("click", goToLevelScreen);
$("#playAgainBtn").addEventListener("click", () => {
$("#winOverlay").classList.add("hidden");
startNewGame();
});
$("#changeLevelFromWinBtn").addEventListener("click", () => {
$("#winOverlay").classList.add("hidden");
goToLevelScreen();
});
$("#helpBtnLevel").addEventListener("click", showHelp);
$("#helpBtnGame").addEventListener("click", showHelp);
$("#helpClose").addEventListener("click", hideHelp);
$("#helpOverlay").addEventListener("click", (e) => {
if (e.target.id === "helpOverlay") hideHelp();
});
});
function showHelp() {
$("#helpOverlay").classList.remove("hidden");
$("#helpOverlay").setAttribute("aria-hidden", "false");
}
function hideHelp() {
$("#helpOverlay").classList.add("hidden");
$("#helpOverlay").setAttribute("aria-hidden", "true");
}
})();