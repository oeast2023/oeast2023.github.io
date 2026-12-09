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

    // 3. Play music & show control button ONLY on Bass Pro Pyramid
    const pyramidAudio = document.getElementById("pyramid-audio");
    const audioBtn = document.getElementById("audio-toggle-btn");

    if (pyramidAudio && audioBtn) {
        if (pageKey === "pyramid") {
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
        } else {
            audioBtn.style.display = "none";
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

// Toggles Play/Pause when the visitor clicks the button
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
        pageImg.src = "peabody.png";
        pageImg.alt = "Mr. Peabody and Sherman";
    }

    // Hide the audio button and stop the music when returning Home
    const pyramidAudio = document.getElementById("pyramid-audio");
    const audioBtn = document.getElementById("audio-toggle-btn");
    if (audioBtn) audioBtn.style.display = "none";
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

function openMapModal() {
 mapModal.hidden = false;
 closeMapModalBtn.focus();
}


function closeMapModal() {
 mapModal.hidden = true;
 openMapModalBtn.focus();
}


homeBtn.addEventListener("click", showHomescreen);
backToHomeBtn.addEventListener("click", showHomescreen);


locButtons.forEach((btn) => {
 btn.addEventListener("click", () => showLocation(btn.dataset.location));
});


// Mount Rushmore hover and focus interaction
if (rushmoreHotspot) {
 const showRushmoreStar = () => rushmoreHotspot.classList.add("is-hovered");
 const hideRushmoreStar = () => rushmoreHotspot.classList.remove("is-hovered");


 rushmoreHotspot.addEventListener("pointerenter", showRushmoreStar);
 rushmoreHotspot.addEventListener("pointerleave", hideRushmoreStar);
 rushmoreHotspot.addEventListener("focusin", showRushmoreStar);
 rushmoreHotspot.addEventListener("focusout", hideRushmoreStar);
 rushmoreHotspot.addEventListener("click", () => {
   rushmoreHotspot.classList.toggle("is-hovered");
 });
}


// Enlarge map modal controls
openMapModalBtn.addEventListener("click", openMapModal);
detailMapBtn.addEventListener("click", openMapModal);
closeMapModalBtn.addEventListener("click", closeMapModal);
mapModalBackdrop.addEventListener("click", closeMapModal);


document.addEventListener("keydown", (event) => {
 if (event.key === "Escape" && !mapModal.hidden) {
   closeMapModal();
 }
});

/* Map at bottom of sidebar */
.sidebar-map-box {
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
}

.map-preview-btn {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  background: #0f131a;
  cursor: zoom-in;
}

.map-preview-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.2s ease;
}

.map-preview-btn:hover img {
  transform: scale(1.04);
}

.map-expand-hint {
  position: absolute;
  inset: auto 0 0 0;
  padding: 0.35rem 0.5rem;
  background: rgba(15, 19, 26, 0.85);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  text-align: center;
}

/* Main Content */
.main-content {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.view {
  display: none;
  max-width: 1050px;
  width: 100%;
  margin: 0 auto;
}

.view.is-visible {
  display: block;
}

.hero-header {
  margin-bottom: 1.5rem;
}

.hero-header h1 {
  margin: 0 0 0.5rem;
  font-size: clamp(1.6rem, 3vw, 2.4rem);
}

.hero-subtitle {
  margin: 0;
  color: var(--text-muted);
  line-height: 1.5;
}

.interactive-map-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);
}

.map-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
  background: #10141c;
}

.map-stage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  user-select: none;
}

/* Hidden Mount Rushmore star until hovered */
.rushmore-hotspot {
  position: absolute;
  left: 42.5%;
  top: 37.5%;
  width: 64px;
  height: 64px;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  background: transparent;
  border: 0;
  padding: 0;
  cursor: pointer;
  z-index: 10;
}

.rushmore-star {
  font-size: 2.2rem;
  line-height: 1;
  color: var(--accent);
  text-shadow:
    0 0 8px rgba(0, 0, 0, 0.85),
    0 0 18px rgba(246, 201, 39, 0.9);
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 0.16s ease, transform 0.16s ease;
  pointer-events: none;
}

.rushmore-hotspot:hover .rushmore-star,
.rushmore-hotspot:focus-visible .rushmore-star,
.rushmore-hotspot.is-hovered .rushmore-star {
  opacity: 1;
  transform: scale(1.15);
}

.rushmore-label {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  white-space: nowrap;
  background: rgba(15, 19, 26, 0.94);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.25rem 0.55rem;
  border-radius: 5px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  opacity: 0;
  transition: opacity 0.16s ease, transform 0.16s ease;
  pointer-events: none;
}

.rushmore-hotspot:hover .rushmore-label,
.rushmore-hotspot:focus-visible .rushmore-label,
.rushmore-hotspot.is-hovered .rushmore-label {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.map-caption {
  margin: 0.85rem 0 0;
  font-size: 0.9rem;
  color: var(--text-muted);
}

/* Detail View */
.back-btn,
.enlarge-from-detail-btn {
  padding: 0.55rem 0.95rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: #273040;
  color: var(--text-main);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.back-btn:hover,
.enlarge-from-detail-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.detail-card {
  margin-top: 1.25rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 2rem;
}

.detail-badge {
  display: inline-block;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 700;
}

.detail-card h2 {
  margin: 0.75rem 0 0.35rem;
  font-size: 1.8rem;
}

.detail-region {
  margin: 0 0 1rem;
  color: var(--text-muted);
  font-weight: 600;
}

.detail-description {
  margin: 0 0 1.5rem;
  line-height: 1.65;
  color: var(--text-main);
}

/* Enlarged Map Modal */
.map-modal[hidden] {
  display: none;
}

.map-modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1.5rem;
}

.map-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.78);
}

.map-modal-content {
  position: relative;
  z-index: 1;
  width: min(94vw, 1300px);
  background: var(--sidebar-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
}

.map-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1.25rem;
  border-bottom: 1px solid var(--border);
}

.map-modal-header h2 {
  margin: 0;
  font-size: 1.05rem;
}

.close-modal-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: #273040;
  color: var(--text-main);
  font-size: 1rem;
  cursor: pointer;
}

.close-modal-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.map-modal-body {
  padding: 1rem;
}

.map-modal-body img {
  width: 100%;
  max-height: 78vh;
  object-fit: contain;
  display: block;
  border-radius: 8px;
}

@media (max-width: 820px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }
}