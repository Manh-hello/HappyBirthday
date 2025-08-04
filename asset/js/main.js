const body = document.body;
const imagePaths = ["./asset/img/img_1.jpg", "./asset/img/img_2.jpg"]; // nhớ tạo thư mục img và ảnh thật

document.addEventListener("click", function () {
  const docEl = document.documentElement;
  if (docEl.requestFullscreen) {
    docEl.requestFullscreen();
  } else if (docEl.webkitRequestFullscreen) {
    docEl.webkitRequestFullscreen();
  } else if (docEl.msRequestFullscreen) {
    docEl.msRequestFullscreen();
  }
}, { once: true });

document.addEventListener("click", function () {
  const music = document.getElementById("bg-music");
  if (music && music.paused) {
    music.play().catch(() => {
      console.log("Tự động phát bị chặn.");
    });
  }
}, { once: true });

function createFallingText() {
  const el = document.createElement("div");
  el.className = "falling-text";
  el.textContent = "CHÚC MỪNG SINH NHẬT";

  let left = Math.random() * 100;
  let baseSize = window.innerWidth > 768 ? 14 : 10;
  el.style.left = left + "vw";
  el.style.fontSize = baseSize + Math.random() * 4 + "px";
  el.style.top = "0";
  body.appendChild(el);

  let y = 0;
  let speed = 0.2 + Math.random() * 0.5;

  function fall() {
    y += speed;
    el.style.transform = `translateY(${y}px)`;
    if (y < window.innerHeight + 50) {
      requestAnimationFrame(fall);
    } else {
      el.remove();
    }
  }

  fall();
}

function createFallingImage() {
  const img = document.createElement("img");
  img.className = "falling-img";
  img.src = imagePaths[Math.floor(Math.random() * imagePaths.length)];
  img.style.left = Math.random() * 100 + "vw";
  img.style.width = 40 + Math.random() * 30 + "px";
  img.style.top = "0";
  body.appendChild(img);

  let y = 0;
  let speed = 0.2 + Math.random() * 0.5;

  function fall() {
    y += speed;
    img.style.transform = `translateY(${y}px)`;
    if (y < window.innerHeight + 50) {
      requestAnimationFrame(fall);
    } else {
      img.remove();
    }
  }

  fall();
}

// tạo hiệu ứng rơi liên tục
setInterval(() => createFallingText(), 200);
setInterval(() => createFallingImage(), 500);

// hiệu ứng tụ hạt
function startParticleSequence(texts, delayBetween = 7000) {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  let fontSize;
  let particles = [];
  let currentTextIndex = 0;
  let isScattering = false;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    fontSize = window.innerWidth > 768 ? 100 : 40;
  }

  function fitFontSizeToCanvas(text) {
    let size = fontSize;
    ctx.font = `bold ${size}px Arial`;
    const paddingX = canvas.width * 0.1;
    const maxTextWidth = canvas.width - paddingX * 2;

    while (ctx.measureText(text).width > maxTextWidth && size > 10) {
      size -= 2;
      ctx.font = `bold ${size}px Arial`;
    }
    return size;
  }

  function createTextParticles(text) {
    particles = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const lines = text.split("\n");
    const fontSize = fitFontSizeToCanvas(lines[0]);
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const totalHeight = lines.length * fontSize * 1.2;
    const startY = canvas.height / 2 - totalHeight / 2;

    lines.forEach((line, i) => {
      ctx.fillText(line, canvas.width / 2, startY + i * fontSize * 1.2);
    });

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const spacing = window.innerWidth > 768 ? 5 : 3;
    for (let y = 0; y < canvas.height; y += spacing) {
      for (let x = 0; x < canvas.width; x += spacing) {
        const index = (y * canvas.width + x) * 4;
        if (imageData.data[index + 3] > 128) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            tx: x,
            ty: y,
            vx: 0,
            vy: 0,
          });
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#FF6FA7";
    for (let p of particles) {
      if (isScattering) {
        p.vx += (Math.random() - 0.5) * 0.5;
        p.vy += (Math.random() - 0.5) * 0.5;
      } else {
        let dx = p.tx - p.x;
        let dy = p.ty - p.y;
        p.vx += dx * 0.01;
        p.vy += dy * 0.01;
      }

      p.vx *= 0.65;
      p.vy *= 0.65;
      p.x += p.vx;
      p.y += p.vy;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(animateParticles);
  }

  function showNextText() {
    isScattering = false;
    const currentText = texts[currentTextIndex];
    createTextParticles(currentText);

    setTimeout(() => {
      if (currentTextIndex < texts.length - 1) {
        isScattering = true;

        setTimeout(() => {
          currentTextIndex++;
          showNextText();
        }, 2000);
      }
    }, delayBetween);
  }

  resizeCanvas();
  window.addEventListener("resize", () => {
    resizeCanvas();
    createTextParticles(texts[currentTextIndex]);
  });

  animateParticles();
  showNextText();
}

startParticleSequence([
  "HAPPY BIRTHDAY",
  "LẠI HỒ\nHUYỀN TRANG",
  "06/08/2004",
  "Chúc em tuổi mới\nthật vui vẻ",
  "Luôn tràn ngập tiếng cười\nvà niềm vui",
  "Học hành tấn tới,\nsự nghiệp thăng hoa",
  "Xinh đẹp, duyên dáng\nvà luôn tự tin",
  "Mỗi ngày đều có\nlý do để mỉm cười",
  "Em thật đặc biệt – hãy\nluôn là chính mình ",
  "Happy tuổi mới nhaaaa ~ ",
]);
