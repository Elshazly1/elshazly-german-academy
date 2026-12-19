// Subtle hacker-style Matrix green code rain for the outer shell
let rafId = null;
let enabled = true;

export function initMatrixRain(canvasId = "matrix-bg") {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const chars = "01アイウエオカキクケコDERDIEDASA1ÄÖÜß<>{}[]$#@*+";
  const fontSize = 14;
  let columns = 0;
  let drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.max(1, Math.floor(canvas.width / fontSize));
    drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -40));
  }

  resize();
  window.addEventListener("resize", resize);

  let lastTime = 0;
  function draw(ts) {
    if (!enabled) return;
    rafId = requestAnimationFrame(draw);
    if (ts - lastTime < 45) return; // ~22 fps for low CPU & battery usage
    lastTime = ts;

    ctx.fillStyle = "rgba(2, 6, 23, 0.14)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px monospace`;
    for (let i = 0; i < drops.length; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      const y = drops[i] * fontSize;
      // Occasional bright head glyph, mostly classic matrix green
      ctx.fillStyle = Math.random() > 0.92 ? "#86efac" : "#22c55e";
      ctx.fillText(ch, i * fontSize, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  rafId = requestAnimationFrame(draw);

  return {
    toggle() {
      enabled = !enabled;
      canvas.style.opacity = enabled ? "0.28" : "0";
      if (enabled) {
        lastTime = 0;
        rafId = requestAnimationFrame(draw);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
      }
      return enabled;
    },
    isEnabled() {
      return enabled;
    }
  };
}
