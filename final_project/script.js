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

