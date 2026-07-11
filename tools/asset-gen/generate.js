// Procedurally draws a layered pixel-art basketball player avatar: a base
// body sprite plus separate transparent-background sprites for each
// equippable shop item (shirts, shorts, shoes, hats). All layers share the
// same 16x32 grid so they stack pixel-perfectly on top of each other in the
// mobile app's AvatarView component.
const fs = require("fs");
const path = require("path");
const { PNG } = require("pngjs");

const GRID_W = 16;
const GRID_H = 32;
const SCALE = 10;
const OUT_DIR = path.join(__dirname, "..", "..", "app", "assets", "avatar");

fs.mkdirSync(OUT_DIR, { recursive: true });

function newGrid() {
  return Array.from({ length: GRID_H }, () => new Array(GRID_W).fill(null));
}

function rect(grid, x, y, w, h, color) {
  for (let j = y; j < y + h; j++) {
    for (let i = x; i < x + w; i++) {
      if (j >= 0 && j < GRID_H && i >= 0 && i < GRID_W) grid[j][i] = color;
    }
  }
}

function px(grid, x, y, color) {
  if (y >= 0 && y < GRID_H && x >= 0 && x < GRID_W) grid[y][x] = color;
}

function hexToRgba(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  const a = h.length > 6 ? parseInt(h.substring(6, 8), 16) : 255;
  return [r, g, b, a];
}

function writePng(grid, filename) {
  const png = new PNG({ width: GRID_W * SCALE, height: GRID_H * SCALE });
  for (let gy = 0; gy < GRID_H; gy++) {
    for (let gx = 0; gx < GRID_W; gx++) {
      const color = grid[gy][gx];
      const [r, g, b, a] = color ? hexToRgba(color) : [0, 0, 0, 0];
      for (let sy = 0; sy < SCALE; sy++) {
        for (let sx = 0; sx < SCALE; sx++) {
          const px_ = (gx * SCALE + sx) + (gy * SCALE + sy) * png.width;
          const idx = px_ * 4;
          png.data[idx] = r;
          png.data[idx + 1] = g;
          png.data[idx + 2] = b;
          png.data[idx + 3] = a;
        }
      }
    }
  }
  const outPath = path.join(OUT_DIR, filename);
  png.pack().pipe(fs.createWriteStream(outPath));
  console.log("wrote", outPath);
}

// --- Shared body layout constants (columns/rows on the 16x32 grid) ---
const SKIN = "#e8b088";
const SKIN_SHADE = "#c88f68";
const TORSO = { x: 5, y: 7, w: 6, h: 10 };
const ARM_L = { x: 3, y: 7, w: 2, h: 9 };
const ARM_R = { x: 11, y: 7, w: 2, h: 9 };
const HAND_L = { x: 3, y: 16, w: 2, h: 1 };
const HAND_R = { x: 11, y: 16, w: 2, h: 1 };
const SHORTS_BOX = { x: 4, y: 17, w: 8, h: 4 };
const LEG_L = { x: 4, y: 21, w: 3, h: 7 };
const LEG_R = { x: 9, y: 21, w: 3, h: 7 };
const SHOE_L = { x: 3, y: 28, w: 4, h: 4 };
const SHOE_R = { x: 9, y: 28, w: 4, h: 4 };

function drawBaseBody() {
  const g = newGrid();
  // head
  rect(g, 5, 0, 6, 6, SKIN);
  px(g, 5, 1, SKIN_SHADE); // left ear shading
  px(g, 10, 1, SKIN_SHADE); // right ear shading
  px(g, 6, 3, "#3a2a1f"); // left eye
  px(g, 9, 3, "#3a2a1f"); // right eye
  rect(g, 6, 5, 4, 1, SKIN_SHADE); // mouth line
  // neck
  rect(g, 7, 6, 2, 1, SKIN_SHADE);
  // bare torso + arms fallback (mostly hidden once a shirt is equipped)
  rect(g, TORSO.x, TORSO.y, TORSO.w, TORSO.h, SKIN);
  rect(g, ARM_L.x, ARM_L.y, ARM_L.w, ARM_L.h, SKIN);
  rect(g, ARM_R.x, ARM_R.y, ARM_R.w, ARM_R.h, SKIN);
  rect(g, HAND_L.x, HAND_L.y, HAND_L.w, HAND_L.h, SKIN_SHADE);
  rect(g, HAND_R.x, HAND_R.y, HAND_R.w, HAND_R.h, SKIN_SHADE);
  // bare hips/legs fallback (mostly hidden once shorts + shoes are equipped)
  rect(g, SHORTS_BOX.x, SHORTS_BOX.y, SHORTS_BOX.w, SHORTS_BOX.h, SKIN);
  rect(g, LEG_L.x, LEG_L.y, LEG_L.w, LEG_L.h, SKIN);
  rect(g, LEG_R.x, LEG_R.y, LEG_R.w, LEG_R.h, SKIN);
  writePng(g, "base_body.png");
}

function shade(hex, amount) {
  const [r, g, b] = hexToRgba(hex);
  const f = (c) => Math.max(0, Math.min(255, Math.round(c * (1 - amount))));
  return `#${[f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function drawShirt(assetKey, color, { jersey = false } = {}) {
  const g = newGrid();
  rect(g, TORSO.x, TORSO.y, TORSO.w, TORSO.h, color);
  rect(g, TORSO.x, TORSO.y, TORSO.w, 2, shade(color, -0.15)); // shoulder highlight
  rect(g, TORSO.x, TORSO.y + TORSO.h - 2, TORSO.w, 2, shade(color, 0.25)); // hem shadow
  // short sleeves capping the top of each arm
  rect(g, ARM_L.x, ARM_L.y, ARM_L.w, 3, color);
  rect(g, ARM_R.x, ARM_R.y, ARM_R.w, 3, color);
  if (jersey) {
    rect(g, TORSO.x, TORSO.y + 3, TORSO.w, 1, "#ffffff");
    rect(g, TORSO.x + 2, TORSO.y + 5, 2, 3, shade(color, -0.4));
  }
  writePng(g, `${assetKey}.png`);
}

function drawShorts(assetKey, color) {
  const g = newGrid();
  rect(g, SHORTS_BOX.x, SHORTS_BOX.y, SHORTS_BOX.w, SHORTS_BOX.h, color);
  rect(g, SHORTS_BOX.x, SHORTS_BOX.y, SHORTS_BOX.w, 1, shade(color, -0.15));
  rect(g, SHORTS_BOX.x, SHORTS_BOX.y + SHORTS_BOX.h - 1, SHORTS_BOX.w, 1, shade(color, 0.25));
  rect(g, SHORTS_BOX.x + SHORTS_BOX.w / 2 - 1, SHORTS_BOX.y, 1, SHORTS_BOX.h, "#ffffff");
  writePng(g, `${assetKey}.png`);
}

function drawShoes(assetKey, upper, { sole = "#f4f4f4", accent } = {}) {
  const g = newGrid();
  for (const shoe of [SHOE_L, SHOE_R]) {
    rect(g, shoe.x, shoe.y, shoe.w, shoe.h - 1, upper);
    rect(g, shoe.x, shoe.y + shoe.h - 1, shoe.w, 1, sole);
    if (accent) rect(g, shoe.x + 1, shoe.y + 1, shoe.w - 2, 1, accent);
  }
  writePng(g, `${assetKey}.png`);
}

function drawHatHeadband(assetKey, color) {
  const g = newGrid();
  rect(g, 5, 1, 6, 1, color);
  writePng(g, `${assetKey}.png`);
}

function drawHatCap(assetKey, color, { snapback = false } = {}) {
  const g = newGrid();
  rect(g, 4, -1, 8, 3, color);
  rect(g, 4, 1, 8, 1, shade(color, 0.2));
  rect(g, 9, 2, 4, 1, snapback ? "#ffffff" : shade(color, 0.3)); // brim
  if (snapback) px(g, 6, 0, "#ffffff"); // logo dot
  writePng(g, `${assetKey}.png`);
}

drawBaseBody();

drawShirt("shirt_grey", "#7a7a7a");
drawShirt("shirt_black", "#2b2b2b");
drawShirt("shirt_white", "#f2f2f2");
drawShirt("shirt_red", "#c8362c", { jersey: true });
drawShirt("shirt_blue", "#2b5fc8", { jersey: true });

drawShorts("shorts_black", "#232323");
drawShorts("shorts_white", "#eaeaea");
drawShorts("shorts_red", "#b8342b");
drawShorts("shorts_blue", "#28509e");

drawShoes("shoes_classic", "#1c1c1c", { sole: "#f4f4f4" });
drawShoes("shoes_red", "#b8342b", { sole: "#f4f4f4", accent: "#ffffff" });
drawShoes("shoes_blue", "#28509e", { sole: "#f4f4f4", accent: "#ffffff" });
drawShoes("shoes_gold", "#d4af37", { sole: "#fff8e0", accent: "#fff2b0" });

drawHatHeadband("hat_headband_black", "#2b2b2b");
drawHatHeadband("hat_headband_red", "#b8342b");
drawHatCap("hat_cap_black", "#2b2b2b");
drawHatCap("hat_cap_snapback", "#d4af37", { snapback: true });

console.log("Done generating avatar assets.");
