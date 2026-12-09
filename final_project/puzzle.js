let puzzleSize = 3;
let puzzleTiles = new Array();
let puzzleEmptyIdx = 8;
let puzzleMoves = 0;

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
   for (let i = 1; i < total; i++) puzzleTiles.push(i);
   puzzleTiles.push(0);
   puzzleEmptyIdx = total - 1;
   puzzleMoves = 0;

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

   let solved = true;
   for (let i = 0; i < puzzleTiles.length - 1; i++) {
       if (puzzleTiles[i] !== i + 1) solved = false;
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
   board.style.gridTemplateColumns = `repeat(${puzzleSize}, 1fr)`;
   board.style.gridTemplateRows = `repeat(${puzzleSize}, 1fr)`;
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
           tile.style.backgroundSize = `${puzzleSize * 100}% ${puzzleSize * 100}%`;
           tile.style.backgroundPosition = `${xPct}% ${yPct}%`;
           tile.onclick = () => slidePuzzleTile(i);
       }
       board.appendChild(tile);
   }
}
