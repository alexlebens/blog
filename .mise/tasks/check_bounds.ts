import fs from 'fs';

const svg = fs.readFileSync('src/components/images/Map.astro', 'utf8');
const paths = svg.match(/d="([^"]+)"/g) || [];

let minX = Infinity,
  maxX = -Infinity;
let minY = Infinity,
  maxY = -Infinity;

paths.forEach((p) => {
  const d = p.substring(3, p.length - 1);
  const coords = d.match(/-?\d+\.?\d*/g);
  if (!coords) return;

  for (let i = 0; i < coords.length; i += 2) {
    const x = parseFloat(coords[i]);
    const y = parseFloat(coords[i + 1]);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
});

console.log(`Bounding Box:`);
console.log(`X: ${minX} to ${maxX}`);
console.log(`Y: ${minY} to ${maxY}`);
