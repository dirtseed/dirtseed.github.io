// Drifts the sienna lines behind the logo, using the formula from the game's intro.
// They stay still for anyone who has Reduce Motion turned on.
const lines = document.querySelectorAll('.waves path');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let last = 0;

function draw(now) {
  if (reduce.matches) return;
  requestAnimationFrame(draw);
  if (now - last < 33) return;
  last = now;
  const u = 0.5 - 0.5 * Math.cos(now / 9000 + Math.PI / 3); // slowly there and back
  lines.forEach((line, j) => {
    let d = 'M';
    for (let x = 0; x <= 1920; x += 20) {
      const t = x / 1920;
      const y = 658 + 58 * Math.sin(8 * t + u * 5) + 24 * Math.cos(17 * t + u * 4 + j * 0.42)
        + j * 4 - 248 * Math.sin(3 * t + u * 1.2) ** 2;
      d += (x ? 'L' : '') + x + ' ' + y.toFixed(1);
    }
    line.setAttribute('d', d);
  });
}

requestAnimationFrame(draw);
reduce.addEventListener('change', () => requestAnimationFrame(draw));
