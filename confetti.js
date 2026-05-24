const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const customCursor = document.querySelector('.custom-cursor');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
let running = false;

function startConfetti() {
  running = true;
}

function stopConfetti() {
  running = false;
}

window.addEventListener("keypress", (e) => {
  const keyName = e.key;

  if (keyName === " " && running){
    stopConfetti();
  }else{
    startConfetti();
  }
});

window.addEventListener("click", () => {
  if (running) {
    stopConfetti();
  } else {
    startConfetti();
  }
});

document.addEventListener('mousemove', (e) => {
  customCursor.style.left = `${e.clientX}px`;
  customCursor.style.top = `${e.clientY -20}px`;
});

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function createParticle() {
  return {
    x: mouse.x,
    y: mouse.y,
    size: Math.random() * 7 + 2,
    speedY: Math.random() * 3 + 3,
    speedX: (Math.random() - 0.5) * 4,   // sideways spread
    color: `hsl(${Math.random() * 45 + 185 }, ${Math.random() * 20+80}%, ${Math.random() * 40+40}%)`
  };
}

function update() {
  // Sky background
  ctx.fillStyle = "#87CEEB"; // light blue sky
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Grass at the bottom
  const grassHeight = canvas.height * 0.2; // 20% of screen height
  ctx.fillStyle = "#4CAF50"; // green grass

  ctx.fillRect(
    0,
    canvas.height - grassHeight,
    canvas.width,
    grassHeight
  );

  if (running) {
    for (let i = 0; i < 1; i++) {
      particles.push(createParticle());
    }
  }

  particles.forEach(p => {
    p.y += p.speedY;
    p.x += p.speedX;

    // Grass starts here
    const grassTop = canvas.height - grassHeight;

    // If particle reaches the grass, stop drawing it
    if (p.y >= grassTop) {
      p.absorbed = true;
      return;
    }

    ctx.fillStyle = p.color || "black";
    // ctx.fillRect(p.x, p.y, p.size, p.size*1.2);
    ctx.beginPath();
    // ctx.ellipse(p.x, p.y, p.size, p.size*1.2, Math.random() * Math.PI, 0, 2 * Math.PI);
    ctx.moveTo(p.x, p.y); // tip (top point)

    // left curve down
    ctx.quadraticCurveTo(
      p.x - p.size, 
      p.y + p.size * 1.5, 
      p.x, 
      p.y + p.size * 2
    );

    // right curve back up
    ctx.quadraticCurveTo(
      p.x + p.size, 
      p.y + p.size * 1.5, 
      p.x, 
      p.y
    );

    ctx.fill(); 

  });

  particles = particles.filter(
    p => !p.absorbed && p.y < canvas.height
  );
  requestAnimationFrame(update);
}

update();
console.log("It works!");