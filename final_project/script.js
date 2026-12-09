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
    const gameWrapper = document.getElementById("pyramid-game-wrapper");

    if (pageKey === "pyramid") {
        if (gameBtn) {
            gameBtn.style.display = "inline-block";
            gameBtn.textContent = "🧩 Play Puzzle";
        }
        if (gameWrapper) gameWrapper.style.display = "none";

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


   // Restore the original home image (matches peabody.jpg in index.html)
   const pageImg = document.getElementById("page-image");
   if (pageImg) {
       pageImg.src = "peabody.jpg";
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
    const gameBtn = document.getElementById("game-toggle-btn");
    const gameWrapper = document.getElementById("pyramid-game-wrapper");
    if (gameBtn) gameBtn.style.display = "none";
    if (gameWrapper) gameWrapper.style.display = "none";



   const mainContent = document.querySelector(".main-content");
   if (mainContent) {
       mainContent.classList.remove("wonder-animation");
       mainContent.scrollTop = 0;
   }

    const gameBtn = document.getElementById("game-toggle-btn");
    const gameWrapper = document.getElementById("pyramid-game-wrapper");
    if (gameBtn) gameBtn.style.display = "none";
    if (gameWrapper) gameWrapper.style.display = "none";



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