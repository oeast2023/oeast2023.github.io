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

  // 9 images of the Bass Pro Pyramid in Memphis, TN: indices 0–2 Easy, 3–5 Medium, 6–8 Hard.
  const PUZZLE_IMAGES = [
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
  ];

  const IMAGE_INDEX_BY_LEVEL = {
    easy: [0, 1, 2],
    medium: [3, 4, 5],
    hard: [6, 7, 8],
  };

  let state = {
    level: "easy",
    size: 4,
    grid: [],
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
    const neighbors = [];
    if (row > 0) neighbors.push(index - n);
    if (row < n - 1) neighbors.push(index + n);
    if (col > 0) neighbors.push(index - 1);
    if (col < n - 1) neighbors.push(index + 1);
    return neighbors;
  }

  function createSolvablePuzzle(size) {
    const n = size * size;
    const grid = [];
    for (let i = 1; i < n; i++) grid.push(i);
    grid.push(0);
    let emptyIndex = n - 1;
    const movesCount = SHUFFLE_MOVES[state.level] || 500;
    for (let i = 0; i < movesCount; i++) {
      const neighbors = getNeighbors(emptyIndex, size);
      const next = neighbors[Math.floor(Math.random() * neighbors.length)];
      [grid[emptyIndex], grid[next]] = [grid[next], grid[emptyIndex]];
      emptyIndex = next;
    }
    return { grid, emptyIndex };
  }

  function startNewGame() {
    state.size = LEVELS[state.level];
    const indices = IMAGE_INDEX_BY_LEVEL[state.level];
    state.currentImageUrl = PUZZLE_IMAGES[indices[Math.floor(Math.random() * indices.length)]];
    const { grid, emptyIndex } = createSolvablePuzzle(state.size);
    state.grid = grid;
    state.emptyIndex = emptyIndex;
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
    [state.grid[empty], state.grid[index]] = [state.grid[index], state.grid[empty]];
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
