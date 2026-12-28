(() => {
  "use strict";
  const screens = [...document.querySelectorAll(".screen")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const topNav = document.getElementById("topNav");
  const menuToggle = document.getElementById("menuToggle");
  let currentScreen = 0;
  let transitionBusy = false;

 function showScreen (index) {
    const next = Math.max(0, Math.min(screens.length - 1, Number(index)));
    if (next === currentScreen || transitionBusy) return;
    transitionBusy = true;
    const oldScreen = screens[currentScreen];
    oldScreen.classList.add("leaving");
    window.setTimeout(() => {
      oldScreen.classList.remove("active", "leaving");
      screens[next].classList.add("active");
      currentScreen = next;
      navLinks.forEach((link, i) => link.classList.toggle("active", i === next));
      topNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      window.setTimeout(() => { transitionBusy = false; }, 650);
      if (next === 1) launchCelebration();
    }, 280);
  }

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => showScreen(button.dataset.go));
  });
  navLinks.forEach(link => link.addEventListener("click", () => showScreen(link.dataset.go)));
  menuToggle.addEventListener("click", () => {
    const open = topNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  // Countdown: Pakistan Standard Time is UTC+5 (no daylight-saving adjustment).
  const birthdayTarget = Date.UTC(2026, 11, 28, 19, 0, 0);
  const pad = value => String(value).padStart(2, "0");
  function updateCountdown() {
    let distance = birthdayTarget - Date.now();
    const arrived = distance <= 0;
    if (arrived) distance = 0;
    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);
    document.getElementById("days").textContent = pad(days);
    document.getElementById("hours").textContent = pad(hours);
    document.getElementById("minutes").textContent = pad(minutes);
    document.getElementById("seconds").textContent = pad(seconds);
    if (arrived) {
      document.getElementById("countdownNote").textContent = "IT'S YOUR DAY · 29 DECEMBER 2026";
      document.querySelector("#welcome h1").innerHTML = "Today Is<br><span>Your Special Day.</span>";
    }
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Background particles.
  const particleHost = document.getElementById("particles");
  for (let i = 0; i < 34; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${12 + Math.random() * 20}s`;
    particle.style.animationDelay = `${-Math.random() * 20}s`;
    particleHost.appendChild(particle);
  }

  // Fireworks and confetti are created only when celebration is shown.
  function launchCelebration() {
    const fireworks = document.getElementById("fireworks");
    const confetti = document.getElementById("confetti");
    if (!fireworks.childElementCount) {
      for (let i = 0; i < 9; i++) {
        const burst = document.createElement("span");
        burst.className = "burst";
        burst.style.left = `${8 + Math.random() * 84}%`;
        burst.style.top = `${10 + Math.random() * 65}%`;
        burst.style.animationDelay = `${Math.random() * 2}s`;
        fireworks.appendChild(burst);
      }
    }
    if (!confetti.childElementCount) {
      for (let i = 0; i < 48; i++) {
        const bit = document.createElement("span");
        bit.className = "confetti";
        bit.style.left = `${Math.random() * 100}%`;
        bit.style.animationDelay = `${Math.random() * 4}s`;
        bit.style.animationDuration = `${3 + Math.random() * 3}s`;
        confetti.appendChild(bit);
      }
    }
  }
  document.getElementById("celebrateAgain").addEventListener("click", () => {
    showScreen(2);
});
  // Balloon wishes.
  
 // Four birthday balloons with individual wishes.
const balloons = [...document.querySelectorAll("#balloonStage .balloon")];
const balloonContinue = document.getElementById("balloonContinue");
let poppedCount = 0;

balloons.forEach(balloon => {
  balloon.addEventListener("click", () => {
    if (balloon.classList.contains("popped")) return;

    balloon.classList.add("popped");
    balloon.disabled = true;

    const wishElement = balloon
      .closest(".balloon-card")
      .querySelector(".balloon-card-wish");

    wishElement.textContent = balloon.dataset.wish;
    wishElement.hidden = false;

    poppedCount++;

    if (poppedCount === 4) {
      balloonContinue.hidden = false;
    }
  });
});
  
  
  // Cake wish and candle interaction.
  document.getElementById("blowCandle").addEventListener("click", () => {
    document.getElementById("flame").classList.add("out");

    document.getElementById("cakeWish").textContent =
      "Happy Birthday, Ibrahim! May all your wishes come true!";

    setTimeout(() => {
      showScreen(4);
    }, 1500);
  });

  
  // Photo placeholders gracefully become real photos when files are added.
  const photoModal = document.getElementById("photoModal");
  const modalImage = document.getElementById("modalImage");
  document.querySelectorAll(".photo-card").forEach(card => {
    const path = card.dataset.photo;
    const image = new Image();
    image.src = path;
    image.alt = card.dataset.caption;
    image.onload = () => {
      const placeholder = card.querySelector(".photo-placeholder");
      if (placeholder) placeholder.replaceWith(image);
    };
    card.addEventListener("click", () => {
      if (!image.complete || !image.naturalWidth) {
        document.getElementById("modalCaption").textContent = "Add your photograph as " + path.split("/").pop() + " inside the photos folder.";
        modalImage.style.display = "none";
      } else {
        modalImage.style.display = "block";
        modalImage.src = path;
        document.getElementById("modalCaption").textContent = card.dataset.caption;
      }
      photoModal.classList.add("show");
    });
  });
  function closePhoto() { photoModal.classList.remove("show"); }
  document.getElementById("modalClose").addEventListener("click", closePhoto);
  photoModal.addEventListener("click", event => { if (event.target === photoModal) closePhoto(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closePhoto(); });

  // Letter reveal with typing effect. This is a draft until the final message is agreed.
  const letterText = `Happy Birthday My Love! ❤️

Meri jaan, meri zindagi, tumhein janam din bohat bohat mubarak ho! 🥰❤️ Allah tumhari zindagi ko hamesha khushiyon, mohabbat aur kamyabiyon se bhar de. Tum meri zindagi ka woh khoobsurat hissa ho jiske bina sab kuch adhoora lagta hai.

Meri dua hai ke tumhari har khwahish poori ho, tumhare chehre par hamesha muskurahat rahe aur tum kabhi kisi gham ka saamna na karo. ❤️

Tum sirf meri mohabbat nahi, meri khushi, mera sukoon aur meri duniya ho. Main chahta/chahti hoon ke tumhara har aane wala birthday mere saath aur bhi zyada khoobsurat ho. 🫂💋

I Love You So Much, My Life! ❤️🎂

Allah tumhein hamesha mera banaye rakhe. Ameen! ❤️😘`;
  let typingTimer = null;
  document.getElementById("openLetter").addEventListener("click", () => {
    const envelope = document.getElementById("envelope");
    const output = document.getElementById("typedLetter");
    if (envelope.classList.contains("open")) {
      output.textContent = "";
      envelope.classList.remove("open");
      document.getElementById("openLetter").innerHTML = 'Open Your Letter <span>↗</span>';
      if (typingTimer) clearInterval(typingTimer);
      return;
    }
    envelope.classList.add("open");
    document.getElementById("openLetter").innerHTML = 'Close Your Letter <span>↙</span>';
    output.textContent = "";
    let position = 0;
    if (typingTimer) clearInterval(typingTimer);
    typingTimer = window.setInterval(() => {
      output.textContent += letterText.charAt(position);
      position++;
      if (position >= letterText.length) clearInterval(typingTimer);
    }, 24);
  });

  // Music begins only after an explicit click on the music control.
  const audio = document.getElementById("backgroundMusic");
  const musicToggle = document.getElementById("musicToggle");
  const muteToggle = document.getElementById("muteToggle");
  musicToggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        musicToggle.innerHTML = "♫ <span>Pause</span>";
        musicToggle.setAttribute("aria-label", "Pause music");
      } catch (error) {
        musicToggle.innerHTML = "♫ <span>Add music</span>";
        alert("Music file nahi mili. music folder mein instrumental.mp3 add karein, phir dobara Play dabayein.");
      }
    } else {
      audio.pause();
      musicToggle.innerHTML = "♫ <span>Play</span>";
      musicToggle.setAttribute("aria-label", "Play music");
    }
  });
  muteToggle.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteToggle.innerHTML = audio.muted ? "◖ <span>Unmute</span>" : "◖ <span>Sound</span>";
    muteToggle.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");
  });

  // Replay returns to the welcome screen and resets the interactive elements.
  document.getElementById("replay").addEventListener("click", () => {
   balloons.forEach(balloon => {
  balloon.classList.remove("popped");
  balloon.disabled = false;

  const wishElement = balloon
    .closest(".balloon-card")
    .querySelector(".balloon-card-wish");

  wishElement.textContent = "";
  wishElement.hidden = true;
});

poppedCount = 0;
balloonContinue.hidden = true;
    document.getElementById("flame").classList.remove("out");
    document.getElementById("cakeWish").textContent = "";
    document.getElementById("envelope").classList.remove("open");
    document.getElementById("typedLetter").textContent = "";
    document.getElementById("openLetter").innerHTML = 'Open Your Letter <span>↗</span>';
    if (typingTimer) clearInterval(typingTimer);
    showScreen(0);
  });
})();
// Interactive birthday gift box
const giftBox = document.getElementById("giftBox");
const giftReveal = document.getElementById("giftReveal");

giftBox.addEventListener("click", () => {
  const isOpen = giftBox.classList.toggle("open");

  giftBox.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    giftReveal.hidden = false;
  } else {
    giftReveal.hidden = true;
  }
});
