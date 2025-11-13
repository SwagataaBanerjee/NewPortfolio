/* ============================= */
/* LOADER FADE OUT               */
/* ============================= */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => (loader.style.display = "none"), 450);
    }, 600);
  }
});

/* ============================= */
/* PROFILE PHOTO AUTO FIX LOADER */
/* ============================= */
(function () {
  const imgEl = document.getElementById("profilePhoto");
  if (!imgEl) return;

  const candidates = [
    "assets/profile.jpg",
    "assets/profile.png",
    "assets/your-photo.jpg",
    "assets/your-photo.png",
    "assets/avatar.jpg",
    "assets/avatar.png",
    "assets/me.jpg",
    "assets/me.png",
  ];

  let loaded = false;
  let index = 0;

  function tryNext() {
    if (loaded || index >= candidates.length) {
      imgEl.src = imgEl.src || "assets/profile.jpg";
      return;
    }

    const img = new Image();
    const candidate = candidates[index++];

    img.onload = () => {
      if (!loaded) {
        loaded = true;
        imgEl.src = candidate;
      }
    };

    img.onerror = () => tryNext();

    img.src = candidate + "?v=" + Date.now();
  }

  tryNext();
})();

/* ============================= */
/* CUSTOM CURSOR                 */
/* ============================= */
const cursor = document.querySelector(".cursor");
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  if (cursor && glow) {
    cursor.style.left = e.pageX + "px";
    cursor.style.top = e.pageY + "px";
    glow.style.left = e.pageX + "px";
    glow.style.top = e.pageY + "px";
  }
});

/* ============================= */
/* HAMBURGER MENU                */
/* ============================= */
const ham = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

if (ham && navLinks) {
  ham.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

/* ============================= */
/* TYPING TEXT EFFECT            */
/* ============================= */
const typingText = [
  "Full-Stack Developer",
  "UI/UX Designer",
  "Tech Innovator",
  "Problem Solver",
];

let tIndex = 0,
  tChar = 0;
const typingEl = document.querySelector(".typing");

function type() {
  if (!typingEl) return;

  if (tChar < typingText[tIndex].length) {
    typingEl.textContent += typingText[tIndex].charAt(tChar++);
    setTimeout(type, 80);
  } else {
    setTimeout(erase, 1200);
  }
}

function erase() {
  if (!typingEl) return;

  if (tChar > 0) {
    typingEl.textContent = typingText[tIndex].substring(0, --tChar);
    setTimeout(erase, 50);
  } else {
    tIndex = (tIndex + 1) % typingText.length;
    setTimeout(type, 300);
  }
}

setTimeout(type, 600);

/* ============================= */
/* SCROLL REVEAL ANIMATION       */
/* ============================= */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ============================= */
/* 3D TILT CARDS                 */
/* ============================= */
document.querySelectorAll(".tilt").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top;
    const cx = rect.width / 2,
      cy = rect.height / 2;

    const rotX = (y - cy) / 15;
    const rotY = (cx - x) / 15;

    card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  });

  /* keyboard activation */
  card.setAttribute("tabindex", "0");
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const link = card.closest(".project-link");
      if (link) link.click();
    }
  });
});

/* ============================= */
/* THEME SWITCHER + SAVE TO LS   */
/* ============================= */
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    themeToggle.textContent = document.body.classList.contains("light-mode")
      ? "⚡"
      : "🌙";

    try {
      localStorage.setItem(
        "pf_theme",
        document.body.classList.contains("light-mode") ? "light" : "dark"
      );
    } catch (e) {}
  });

  try {
    const saved = localStorage.getItem("pf_theme");
    if (saved === "light") {
      document.body.classList.add("light-mode");
      themeToggle.textContent = "☀️";
    }
  } catch (e) {}
}

/* ============================= */
/* STARFIELD BACKGROUND          */
/* ============================= */
(function () {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  let stars = [];

  function initStars() {
    stars = [];
    const count = Math.round((canvas.width * canvas.height) / 3000);

    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.8,
        speed: Math.random() * 0.6 + 0.1,
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.4 + s.size * 0.4})`;
      ctx.fill();

      s.y += s.speed;
      if (s.y > canvas.height) {
        s.y = -2;
        s.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  resize();
  animate();
})();

/* ============================= */
/* FOOTER YEAR                   */
/* ============================= */
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();
