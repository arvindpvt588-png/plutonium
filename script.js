/* ==========================================================================
   SIRF YAHAN APNI DETAILS CHANGE KARO (Baaki neeche kuch mat chhedna)
   ========================================================================== */
const CONFIG = {
  girlfriendName: "Mansiii❤️",          // Uska naam / nickname
  birthDate: "2007-12-02T00:00:00",     // Uski Date of Birth: 02 Dec 2007
  birthdayDate: "2026-12-02T00:00:00",  // Agle birthday ka countdown: 02 Dec 2026
  secretPin: "0212",                    // 4-digit PIN lock code (02 Dec)
  pinHint: "Hint: Your special day (DDMM)",

  // images folder mein rakhi uski 10 solo photos (photos1.jpeg se photos10.jpeg tak)
  memories: [
    {
      img: "images/photos1.jpeg",
      caption: "First, Meet my gorgeous lady when she was too innocient😁🧿"
    },
    {
      img: "images/photos2.jpeg",
      caption: "How adorable we are together!!🫂"
    },
    {
      img: "images/photos3.jpeg",
      caption: "Now meet with this version of you💀"
    },
    {
      img: "images/photos4.jpeg",
      caption: "Such a Pure magic in human form 💖"
    },
    {
      img: "images/photos5.jpeg",
      caption: "Such a cute person naa!!!💋"
    },
    {
      img: "images/photos6.jpeg",
      caption: "Can I be your sun here for a while 👀🌞"
    },
    {
      img: "images/photos7.jpeg",
      caption: "Can never get tired of looking at you 🥰"
    },
    {
      img: "images/photos8.jpeg",
      caption: "What's going through your mind?? Is it about me!!🤭"
    },
    {
      img: "images/photos9.jpeg",
      caption: "Such a absolute vieww.!!! Hainaaa😭🌷"
    },
    {
      img: "images/photos10.jpeg",
      caption: "As always the Main character Energy👸🏻✨"
    }
  ],

  // 6 Balloons ke andar ke cute messages
  balloonWishes: [
    "I am the luckiest, because of you ❤️",
    "May all your biggest dreams come true ✨",
    "Thank you for making every day brighter ☀️",
    "Forever my favorite person 🥰",
    "Here's to a million more laughs together 🥂",
    "I love you more than words can ever say 💖"
  ],

  // Final Love Letter (Dono ` ` ke beech mein apna khud ka message likh le)
  loveLetter: `Happiest Birthdayyy My Darlinggg.!!! ❤️🥹 

First of all, I just want to thankyou for being that amazing part of my life. Pta nhi kaise aur kab tu meri life ka itna important part ban gyi, but ab teri presence meri life ka voh part hai jiske bina mai apni life syd imagine bhi nhi kar paau👀. Teri smile, teri cute si baatein, tera pagalpan, tere nakhre aur voh chhoti chhoti harkatein, everything about you is just so special to mee🫶. Kabhi kabhi teri ek chhoti si baat bhi mere face pe smile le aati hai aur shyd tujhe iska andaza bhi nhi hota😋✨... 

Mai bs yhi chahta hu ki tu hmesha khush rhe🧿, hmesha aise hi smile krti rhe aur tere saare dreams pure ho✨. I hope ki tujhe Life mein tujhe voh sb mile jo tu deserve krti hai, tu apni life mein bhot aage jaaye aur Mai hmesha tujhe proud feel krte hue dekhun.

I want create tons of memories with you,I want to expirence Random adventure with youu. I want to explore this amazing world with My amazing ladyyy😋, I want to laugh on jokes by sitting beside youu..😂❤️. 

I wish ki mai aaj tere paas hota, tujhe ek tight sa hug deta aur personally wish kr pata👀🫂. But filhaal ye chhota sa surprise accept kr lena, I hope ki tujhe yehh sabb psnd aayein... I hope jab tu ise dekhe toh tere face pe ek pyari si smile aaye, because honestly that's all I want.

Thank you for coming into my life and making so many ordinary moments special.
Thankyou for making my days better🫶
Thankyou for making my life more happier.😁
Thankyou for every single thing that u ever done for me😍.
Thankyou for make me feel special😘.
Thankyou for everything💕🫶. 

In my final word, I just want to thank God for bringing you into my life. I don't know what good I did to deserve someone like you, but if I ever get another chance to ask for one wish, I'll choose you all over again. ❤️🥹

Once again, Happiest birthday To the my most favourite person, My charming Girl✨, or meri pyaari Rasamalaiiii🤭.!!! Enjoy your day, Eat a extra gaint bite of cake from my side... 
  
I love you soooo muchhh. ❤️🫂🎀

-From Arvind with lots of love ❤️`
};

/* ==========================================================================
   ISKE NEECHE KUCH CHANGE KARNE KI ZAROORAT NAHI HAI
   ========================================================================== */

// Shared Lightweight Audio Engine (Prevents Mobile Freeze on Cracker/Balloon Pop)
let sharedAudioCtx = null;
let cachedCrackerBuffer = null;

function getSharedAudioContext() {
  if (!sharedAudioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function getCrackerNoiseBuffer(aCtx) {
  if (!cachedCrackerBuffer) {
    const bufferSize = Math.floor(aCtx.sampleRate * 0.22);
    cachedCrackerBuffer = aCtx.createBuffer(1, bufferSize, aCtx.sampleRate);
    const data = cachedCrackerBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (aCtx.sampleRate * 0.045));
    }
  }
  return cachedCrackerBuffer;
}

// 1. Floating Background Hearts
const bgHearts = document.getElementById("bg-hearts");
for (let i = 0; i < 14; i++) {
  const h = document.createElement("span");
  h.className = "bg-heart";
  h.textContent = ["❤️", "💖", "✨", "🌸"][i % 4];
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = 6 + Math.random() * 8 + "s";
  h.style.animationDelay = Math.random() * 5 + "s";
  bgHearts.appendChild(h);
}

// 2. Music Toggle & Auto-Start on "Open your surprise"
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
let isPlaying = false;
if (bgMusic) bgMusic.volume = 0.7;

function startMusic() {
  if (!bgMusic) return;
  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtn.textContent = "🎵";
  }).catch(() => {
    bgMusic.load();
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.textContent = "🎵";
    }).catch(() => {});
  });
}

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "🔇";
    isPlaying = false;
  } else {
    startMusic();
  }
});

function goToStage(num) {
  document.querySelectorAll(".stage").forEach(s => s.classList.remove("active"));
  document.getElementById(`stage-${num}`).classList.add("active");
}

// STAGE 1: Countdown & Time-Lock Until 12:00 AM on Birthday
const openSurpriseBtn = document.getElementById("open-surprise-btn");
let isBirthdayUnlocked = false;

const waitMsgEl = document.createElement("p");
waitMsgEl.className = "lock-wait-msg";
openSurpriseBtn.insertAdjacentElement("afterend", waitMsgEl);

function updateCountdown() {
  const target = new Date(CONFIG.birthdayDate).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    document.getElementById("cd-days").textContent = "00";
    document.getElementById("cd-hours").textContent = "00";
    document.getElementById("cd-mins").textContent = "00";
    document.getElementById("cd-secs").textContent = "00";

    if (!isBirthdayUnlocked) {
      isBirthdayUnlocked = true;
      openSurpriseBtn.classList.remove("locked-btn");
      openSurpriseBtn.textContent = "Open your surprise ✨";
      waitMsgEl.textContent = "🎉 It's your birthday..!! Tap above to unlock your surprise!";
    }
    return;
  }

  isBirthdayUnlocked = false;
  openSurpriseBtn.classList.add("locked-btn");
  openSurpriseBtn.textContent = "🔒 Unlocks at 12:00 AM";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}
setInterval(updateCountdown, 1000);
updateCountdown();

const giftBox = document.getElementById("gift-box");
giftBox.addEventListener("click", () => {
  giftBox.classList.toggle("opened");
});

openSurpriseBtn.addEventListener("click", () => {
  if (!isBirthdayUnlocked) {
    waitMsgEl.textContent = "No peeking babyyy! 🤫 Your Surprise unlocks at 12:00 AM on 2nd Dec ❤️";
    if (navigator.vibrate) navigator.vibrate(150);
    return;
  }
  getSharedAudioContext();
  startMusic();
  goToStage(2);
});

// STAGE 2: Mobile Lock Screen Live Clock, PIN & Shake Error
function updateLockScreenClock() {
  const now = new Date();
  const timeEl = document.getElementById("live-lock-time");
  const dateEl = document.getElementById("live-lock-date");
  if (!timeEl || !dateEl) return;

  const hrs = String(now.getHours()).padStart(2, "0");
  const mins = String(now.getMinutes()).padStart(2, "0");
  timeEl.textContent = `${hrs}:${mins}`;

  const options = { weekday: "long", month: "long", day: "numeric" };
  dateEl.textContent = now.toLocaleDateString("en-US", options);
}
setInterval(updateLockScreenClock, 1000);
updateLockScreenClock();

document.getElementById("pin-hint-text").textContent = CONFIG.pinHint;
let enteredPin = "";
const dots = document.querySelectorAll("#pin-dots span");
const pinError = document.getElementById("pin-error");

function refreshPinDots() {
  dots.forEach((dot, idx) => {
    dot.classList.toggle("filled", idx < enteredPin.length);
  });
}

document.querySelectorAll(".ios-key[data-val]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (enteredPin.length >= 4) return;
    enteredPin += btn.dataset.val;
    pinError.textContent = "";
    refreshPinDots();

    if (enteredPin.length === 4) {
      if (enteredPin === CONFIG.secretPin) {
        triggerCurtainTransition();
      } else {
        const dotsContainer = document.getElementById("pin-dots");
        dotsContainer.classList.add("shake");
        if (navigator.vibrate) navigator.vibrate(200);
        pinError.textContent = "Wrong Passcode! Try again 💔";

        setTimeout(() => {
          dotsContainer.classList.remove("shake");
          enteredPin = "";
          refreshPinDots();
        }, 450);
      }
    }
  });
});

document.getElementById("pin-clear").addEventListener("click", () => {
  enteredPin = "";
  refreshPinDots();
});

document.getElementById("pin-del").addEventListener("click", () => {
  enteredPin = enteredPin.slice(0, -1);
  refreshPinDots();
});

// Red Curtains -> Special Intro Screen -> Stage 3 (Cake)
function triggerCurtainTransition() {
  const overlay = document.getElementById("curtain-overlay");
  const popup = document.getElementById("curtain-popup");
  const openCurtainsBtn = document.getElementById("open-curtains-btn");

  document.querySelectorAll(".stage").forEach(s => s.classList.remove("active"));
  const introStage = document.getElementById("stage-intro");
  if (introStage) {
    introStage.classList.add("active");
  } else {
    goToStage(3);
  }

  overlay.classList.remove("hidden", "open");
  popup.classList.remove("fade-out");

  openCurtainsBtn.onclick = () => {
    popup.classList.add("fade-out");
    overlay.classList.add("open");
    launchConfetti();
    if (!introStage) animateLifeStats();
    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 1300);
  };
}

const introContinueBtn = document.getElementById("intro-continue-btn");
if (introContinueBtn) {
  introContinueBtn.addEventListener("click", () => {
    goToStage(3);
    animateLifeStats();
  });
}

// STAGE 3: Exact Age Calculator + Mic & Button Candle Blow + Smooth Crackers
document.getElementById("gf-name-display").textContent = CONFIG.girlfriendName;

function getExactLifeStats() {
  const birth = new Date(CONFIG.birthDate).getTime();
  const now = Date.now();
  const diffMs = Math.max(0, now - birth);

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Kal 12:00 AM par exact 19 dikhega (20 nahi hoga)
  const years = Math.round(totalDays / 365.2425);

  return { years, totalDays, totalHours, totalMinutes };
}

const initialStats = getExactLifeStats();
const ageStr = String(initialStats.years).padStart(2, "0");
document.getElementById("age-digit-1").textContent = ageStr[0];
document.getElementById("age-digit-2").textContent = ageStr[1];

function rollNumber(el, target, duration = 1400) {
  const startTime = performance.now();
  function update(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const currentVal = Math.floor(ease * target);
    el.textContent = currentVal.toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString();
    }
  }
  requestAnimationFrame(update);
}

let lifeTimerInterval = null;
function animateLifeStats() {
  const stats = getExactLifeStats();
  rollNumber(document.getElementById("stat-years"), stats.years, 1200);
  rollNumber(document.getElementById("stat-days"), stats.totalDays, 1400);
  rollNumber(document.getElementById("stat-hours"), stats.totalHours, 1600);
  rollNumber(document.getElementById("stat-minutes"), stats.totalMinutes, 1800);

  if (lifeTimerInterval) clearInterval(lifeTimerInterval);
  lifeTimerInterval = setInterval(() => {
    const updated = getExactLifeStats();
    document.getElementById("stat-years").textContent = updated.years.toLocaleString();
    document.getElementById("stat-days").textContent = updated.totalDays.toLocaleString();
    document.getElementById("stat-hours").textContent = updated.totalHours.toLocaleString();
    document.getElementById("stat-minutes").textContent = updated.totalMinutes.toLocaleString();
  }, 15000);
}

let candlesBlown = false;
let micStream = null;

function blowOutCandles() {
  if (candlesBlown) return;
  candlesBlown = true;

  if (micStream) {
    micStream.getTracks().forEach(t => t.stop());
    micStream = null;
  }

  document.getElementById("flame-1").classList.add("out");
  document.getElementById("flame-2").classList.add("out");
  document.getElementById("cake-instruction").classList.add("hidden");
  document.getElementById("blow-btn").classList.add("hidden");

  document.getElementById("relight-btn").classList.remove("hidden");
  document.getElementById("make-wish-text").classList.remove("hidden");
  document.getElementById("to-stage-4").classList.remove("hidden");

  // Single unified smooth crackers + confetti burst on next animation frame (Zero Lag)
  requestAnimationFrame(() => {
    launchCelebrationCrackers();
  });
}

function relightCandles() {
  candlesBlown = false;
  document.getElementById("flame-1").classList.remove("out");
  document.getElementById("flame-2").classList.remove("out");
  document.getElementById("cake-instruction").classList.remove("hidden");
  document.getElementById("cake-instruction").textContent = "Tap the cake to blow the candles 🎂";
  document.getElementById("blow-btn").classList.remove("hidden");
  document.getElementById("blow-btn").textContent = "🎤 Blow with your breath";
  document.getElementById("relight-btn").classList.add("hidden");
}

async function startMicBlowDetection() {
  const instruction = document.getElementById("cake-instruction");
  const blowBtn = document.getElementById("blow-btn");

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    blowOutCandles();
    return;
  }

  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const aCtx = getSharedAudioContext();
    const source = aCtx.createMediaStreamSource(micStream);
    const analyser = aCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    instruction.textContent = "🎤 Blow into your mic now... 💨";
    blowBtn.textContent = "Listening... (or tap cake)";

    function detectBlow() {
      if (candlesBlown) return;
      analyser.getByteFrequencyData(dataArray);
      let lowFreqSum = 0;
      for (let i = 0; i < 15; i++) lowFreqSum += dataArray[i];
      if (lowFreqSum / 15 > 135) {
        blowOutCandles();
        return;
      }
      requestAnimationFrame(detectBlow);
    }
    detectBlow();
  } catch (err) {
    blowOutCandles();
  }
}

document.getElementById("blow-btn").addEventListener("click", startMicBlowDetection);
document.getElementById("cake-trigger").addEventListener("click", blowOutCandles);
document.getElementById("relight-btn").addEventListener("click", relightCandles);
document.getElementById("to-stage-4").addEventListener("click", () => goToStage(4));

// STAGE 4: 10 Solo Photos Carousel (Zero-Stuck, Pre-Decoded & Ultra-Smooth)
let photoIdx = 0;
let activeLoadToken = 0;
const FALLBACK_PHOTO = "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&q=80";

// Preload aur pre-decode saari 10 photos taaki slide karte waqt zero lag ho
const preloadedImages = CONFIG.memories.map(item => {
  const img = new Image();
  img.src = item.img;
  if (img.decode) {
    img.decode().catch(() => {});
  }
  return img;
});

function renderPhoto(instant = false) {
  const currentToken = ++activeLoadToken;
  const item = CONFIG.memories[photoIdx];
  const cardEl = document.getElementById("polaroid-card");
  const imgEl = document.getElementById("polaroid-img");
  const capEl = document.getElementById("polaroid-caption");
  const counterEl = document.getElementById("photo-counter");

  counterEl.textContent = `${photoIdx + 1} / ${CONFIG.memories.length}`;

  const applyPhoto = (srcUrl) => {
    if (currentToken !== activeLoadToken) return;
    imgEl.src = srcUrl;
    capEl.textContent = item.caption;
    if (cardEl) cardEl.classList.remove("polaroid-loading");
  };

  if (instant) {
    imgEl.onerror = () => { imgEl.src = FALLBACK_PHOTO; };
    applyPhoto(item.img);
    return;
  }

  // Agar photo pehle se cache mein complete hai toh bina delay turant dikhao
  const cached = preloadedImages[photoIdx];
  if (cached && cached.complete && cached.naturalWidth > 0) {
    applyPhoto(item.img);
    return;
  }

  if (cardEl) cardEl.classList.add("polaroid-loading");

  // Safety timeout: agar net slow ho toh 1.5s mein force-show kar dega (kabhi stuck nahi hoga)
  const safetyTimer = setTimeout(() => {
    applyPhoto(item.img);
  }, 1500);

  const loader = new Image();
  loader.onload = () => {
    clearTimeout(safetyTimer);
    applyPhoto(item.img);
  };
  loader.onerror = () => {
    clearTimeout(safetyTimer);
    applyPhoto(FALLBACK_PHOTO);
  };
  loader.src = item.img;
}

renderPhoto(true);

document.getElementById("prev-photo").addEventListener("click", (e) => {
  e.stopPropagation();
  photoIdx = (photoIdx - 1 + CONFIG.memories.length) % CONFIG.memories.length;
  renderPhoto();
});

document.getElementById("next-photo").addEventListener("click", (e) => {
  e.stopPropagation();
  photoIdx = (photoIdx + 1) % CONFIG.memories.length;
  renderPhoto();
});

document.getElementById("polaroid-card").addEventListener("click", () => {
  photoIdx = (photoIdx + 1) % CONFIG.memories.length;
  renderPhoto();
});

document.getElementById("to-stage-5").addEventListener("click", () => goToStage(5));
// STAGE 5: Screenshot Style 3D Glossy Balloons with Instant Burst & Sparks
const balloonsGrid = document.getElementById("balloons-grid");
const poppedPill = document.getElementById("popped-counter-pill");
const wishDisplay = document.getElementById("wish-display");

const glossyPalette = [
  { light: "#ff9ebb", main: "#f25c8a", dark: "#b52b58" },
  { light: "#ffd280", main: "#f59f3d", dark: "#b86314" },
  { light: "#99dbff", main: "#54a8eb", dark: "#2268a8" },
  { light: "#d6a3ff", main: "#9d5ce5", dark: "#5f27a3" },
  { light: "#9ef0a8", main: "#58c96b", dark: "#248736" },
  { light: "#ffaba3", main: "#f06e65", dark: "#b0322a" }
];

function playBalloonPopSound() {
  try {
    const aCtx = getSharedAudioContext();
    if (!aCtx) return;
    const osc = aCtx.createOscillator();
    const gain = aCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, aCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(45, aCtx.currentTime + 0.09);

    gain.gain.setValueAtTime(0.35, aCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, aCtx.currentTime + 0.09);

    osc.connect(gain);
    gain.connect(aCtx.destination);
    osc.start();
    osc.stop(aCtx.currentTime + 0.09);
  } catch (e) {}
}

let poppedCount = 0;
const totalBalloons = CONFIG.balloonWishes.length;
poppedPill.textContent = `Popped 0/${totalBalloons}`;

CONFIG.balloonWishes.forEach((wish, i) => {
  const pal = glossyPalette[i % glossyPalette.length];

  const slot = document.createElement("div");
  slot.className = "glossy-balloon-slot";
  slot.style.setProperty("--b-light", pal.light);
  slot.style.setProperty("--b-main", pal.main);
  slot.style.setProperty("--b-dark", pal.dark);

  const balloon = document.createElement("div");
  balloon.className = "glossy-balloon";
  balloon.style.animationDelay = `${i * 0.35}s`;

  const string = document.createElement("div");
  string.className = "balloon-string";

  const miniWish = document.createElement("div");
  miniWish.className = "balloon-mini-wish";
  miniWish.textContent = wish;

  slot.appendChild(balloon);
  slot.appendChild(string);
  slot.appendChild(miniWish);

  slot.addEventListener("click", () => {
    if (slot.classList.contains("popped")) return;
    slot.classList.add("popped");
    playBalloonPopSound();

    const rect = balloon.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let s = 0; s < 14; s++) {
      const spark = document.createElement("span");
      spark.className = "pop-spark";
      spark.style.left = cx + "px";
      spark.style.top = cy + "px";
      spark.style.background = pal.main;
      const angle = (Math.PI * 2 * s) / 14;
      const dist = 35 + Math.random() * 35;
      spark.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      spark.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 460);
    }

    poppedCount++;
    poppedPill.textContent = `Popped ${poppedCount}/${totalBalloons}`;
    setTimeout(() => {
      wishDisplay.textContent = `✨ "${wish}"`;
    }, 200);

    if (poppedCount === totalBalloons) {
      setTimeout(() => {
        document.getElementById("to-final-stage").classList.remove("hidden");
        launchConfetti();
      }, 300);
    }
  });

  balloonsGrid.appendChild(slot);
});

document.getElementById("to-final-stage").addEventListener("click", () => {
  goToStage(6);
  initScratchCard();
});

// STAGE 6: Scratch Card & Typewriter Love Letter
function initScratchCard() {
  const canvas = document.getElementById("scratch-canvas");
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#b8b8c7";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#3b0d3c";
  ctx.font = "bold 18px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("✨ Scratch Here ✨", canvas.width / 2, canvas.height / 2 + 6);

  let isDrawing = false;
  let revealed = false;

  function scratch(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    if (!revealed) {
      revealed = true;
      setTimeout(() => {
        document.getElementById("envelope-section").classList.remove("hidden");
      }, 1200);
    }
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  canvas.addEventListener("mousedown", () => (isDrawing = true));
  canvas.addEventListener("mouseup", () => (isDrawing = false));
  canvas.addEventListener("mousemove", e => {
    if (!isDrawing) return;
    const p = getPos(e);
    scratch(p.x, p.y);
  });

  canvas.addEventListener("touchstart", () => (isDrawing = true));
  canvas.addEventListener("touchend", () => (isDrawing = false));
  canvas.addEventListener("touchmove", e => {
    if (!isDrawing) return;
    const p = getPos(e);
    scratch(p.x, p.y);
  });
}

document.getElementById("envelope").addEventListener("click", () => {
  document.getElementById("envelope").classList.add("hidden");
  const paper = document.getElementById("letter-paper");
  const replayBtn = document.getElementById("replay-btn");
  if (replayBtn) replayBtn.classList.remove("show-replay");

  paper.classList.remove("hidden");
  typeWriter(CONFIG.loveLetter, document.getElementById("typewriter-text"), () => {
    if (replayBtn) replayBtn.classList.add("show-replay");
  });
  launchConfetti();
});

function typeWriter(text, el, onComplete) {
  el.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (onComplete) setTimeout(onComplete, 350);
    }
  }, 35);
}

document.getElementById("replay-btn").addEventListener("click", () => location.reload());

// Confetti Animation (Used on Curtains, All Balloons Popped, Love Letter)
let activeEffectRaf = null;
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  if (activeEffectRaf) cancelAnimationFrame(activeEffectRaf);

  const ctx = canvas.getContext("2d");
  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);

  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * w,
    y: -20 - Math.random() * 180,
    r: 4 + Math.random() * 5,
    c: ["#ff4d8d", "#ffd166", "#06d6a0", "#4cc9f0", "#ffffff"][Math.floor(Math.random() * 5)],
    vy: 2.2 + Math.random() * 3.8,
    vx: -1.8 + Math.random() * 3.6
  }));

  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      p.x += p.vx;
      p.y += p.vy;
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x, p.y, p.r, p.r * 1.4);
    }
    frames++;
    if (frames < 135) {
      activeEffectRaf = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, w, h);
      activeEffectRaf = null;
    }
  }
  activeEffectRaf = requestAnimationFrame(draw);
}

// Buttery-Smooth 60 FPS Celebration Crackers (Zero Audio/Canvas Lag on Cake Blow)
function launchCelebrationCrackers() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  if (activeEffectRaf) cancelAnimationFrame(activeEffectRaf);

  const ctx = canvas.getContext("2d");
  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);

  const colors = ["#ff4d8d", "#ffd166", "#06d6a0", "#4cc9f0", "#ffbe0b", "#c77dff", "#ffffff"];
  const bursts = [];

  function playCrackerPop() {
    try {
      const aCtx = getSharedAudioContext();
      if (!aCtx) return;
      const noise = aCtx.createBufferSource();
      noise.buffer = getCrackerNoiseBuffer(aCtx);

      const filter = aCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 900;

      const gain = aCtx.createGain();
      gain.gain.setValueAtTime(0.22, aCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, aCtx.currentTime + 0.22);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(aCtx.destination);
      noise.start();
    } catch (e) {}
  }

  function createCrackerBurst(cx, cy) {
    playCrackerPop();
    const particleCount = 44;
    const baseColor = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.14;
      const speed = 2.6 + Math.random() * 4.8;
      bursts.push({
        x: cx,
        y: cy,
        px: cx,
        py: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        size: 2.5 + Math.random() * 1.8,
        color: i % 3 === 0 ? "#ffd166" : baseColor
      });
    }
  }

  const positions = [
    [0.25, 0.30, 0],
    [0.75, 0.28, 260],
    [0.50, 0.22, 520],
    [0.22, 0.48, 820],
    [0.78, 0.46, 1080],
    [0.38, 0.32, 1360],
    [0.64, 0.34, 1640]
  ];

  positions.forEach(([px, py, delay]) => {
    setTimeout(() => {
      createCrackerBurst(w * px, h * py);
    }, delay);
  });

  let animFrames = 0;
  ctx.lineCap = "round";

  function renderCrackers() {
    ctx.clearRect(0, 0, w, h);

    for (let i = bursts.length - 1; i >= 0; i--) {
      const p = bursts[i];
      p.px = p.x;
      p.py = p.y;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.085;
      p.vx *= 0.965;
      p.vy *= 0.965;
      p.alpha -= 0.017;

      if (p.alpha <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = p.alpha;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size;
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
    }

    ctx.globalAlpha = 1;
    animFrames++;
    if (animFrames < 190 || bursts.length > 0) {
      activeEffectRaf = requestAnimationFrame(renderCrackers);
    } else {
      ctx.clearRect(0, 0, w, h);
      activeEffectRaf = null;
    }
  }

  activeEffectRaf = requestAnimationFrame(renderCrackers);
}

// Optimized 60 FPS Golden Glowing Stars + Minimal Firecrackers
(function initGoldenStarsAndMinimalCrackers() {
  const canvas = document.getElementById("fireworks-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let width = window.innerWidth;
  let height = window.innerHeight;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const spriteSize = 80;
  const starSprite = document.createElement("canvas");
  starSprite.width = spriteSize;
  starSprite.height = spriteSize;
  const sCtx = starSprite.getContext("2d");
  const half = spriteSize / 2;

  const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 250, 215, 1)");
  grad.addColorStop(0.12, "rgba(255, 232, 130, 0.65)");
  grad.addColorStop(0.45, "rgba(255, 200, 70, 0.2)");
  grad.addColorStop(1, "rgba(255, 190, 50, 0)");
  sCtx.fillStyle = grad;
  sCtx.beginPath();
  sCtx.arc(half, half, half, 0, Math.PI * 2);
  sCtx.fill();

  const starCount = 24;
  const stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 28 + Math.random() * 34,
    vy: -(0.25 + Math.random() * 0.35),
    vx: (Math.random() - 0.5) * 0.18,
    twinklePhase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.018 + Math.random() * 0.02
  }));

  const crackerColors = ["#ffd166", "#ff758f", "#ffb703", "#e0aaff"];
  let rockets = [];
  let sparks = [];

  function spawnMinimalRocket() {
    rockets.push({
      x: width * (0.15 + Math.random() * 0.7),
      y: height + 10,
      targetY: height * (0.18 + Math.random() * 0.35),
      vy: -(3.4 + Math.random() * 1.6),
      color: crackerColors[Math.floor(Math.random() * crackerColors.length)]
    });
  }

  function explodeMinimalCracker(x, y, color) {
    const count = 20;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 1.1 + Math.random() * 2;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 0.65,
        size: 1.8,
        color
      });
    }
  }

  function animateBackground() {
    ctx.clearRect(0, 0, width, height);

    if (Math.random() < 0.01 && rockets.length < 1) {
      spawnMinimalRocket();
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = r.color;
      ctx.fillRect(r.x - 1, r.y - 1, 2.5, 2.5);

      if (r.y <= r.targetY) {
        explodeMinimalCracker(r.x, r.y, r.color);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.025;
      s.alpha -= 0.012;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }

    stars.forEach(star => {
      star.y += star.vy;
      star.x += star.vx;
      star.twinklePhase += star.twinkleSpeed;

      if (star.y < -star.size) {
        star.y = height + star.size;
        star.x = Math.random() * width;
      }
      if (star.x < -star.size) star.x = width + star.size;
      if (star.x > width + star.size) star.x = -star.size;

      ctx.globalAlpha = 0.6 + 0.4 * Math.sin(star.twinklePhase);
      ctx.drawImage(
        starSprite,
        star.x - star.size / 2,
        star.y - star.size / 2,
        star.size,
        star.size
      );
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animateBackground);
  }

  animateBackground();
})();