// The portrait as loose grains. Every black dot of the 1-bit image becomes a point on a WebGL canvas laid over the
// hero, at exactly the place and size the image had it, so nothing changes until something moves. The pointer pushes
// the dots aside and they spring back. The headline trades grains with the portrait through exchange(): see Home.astro.

/** A grain's centre, in CSS pixels from the top left corner of the viewport, and how far along the word it is (0–1). */
export interface Grain {
  x: number;
  y: number;
  across: number;
}

export interface Exchange {
  leaving: Grain[]; // the old word
  arriving: Grain[]; // the new word
  size: number; // a word grain's side, in CSS pixels
  color: string; // the word's colour, as getComputedStyle gives it
  departs: (grain: Grain) => number; // ms at which a grain of the old word lets go
  lands: (grain: Grain) => number; // ms at which a grain of the new word reaches its place
  onFrame: (ms: number) => void;
  onEnd: () => void;
}

export interface Field {
  exchange: (trade: Exchange) => boolean;
}

interface Flyer {
  from: [number, number];
  to: [number, number];
  start: number;
  life: number;
  lift: number; // how far it strays from the straight line, in canvas pixels
  inbound: boolean; // towards the portrait
  site: number; // the portrait dot it fills or leaves empty; -1 when it only melts into the portrait
  left: boolean;
  landed: boolean;
  gone: boolean;
}

const STIFFNESS = 55; // of the spring that takes each dot home
const DAMPING = 11;
const LINGER = 180; // ms a grain stays on the new word, while the real letters appear under it
const COOL = 650; // ms a grain of the old word takes to turn from its colour to the portrait's black

const VERTEX = `
precision highp float;
attribute vec2 place; attribute float size; attribute vec3 ink; uniform vec2 view;
varying vec3 color; varying vec2 center; varying float side;
void main() {
  gl_Position = vec4(place.x / view.x * 2.0 - 1.0, 1.0 - place.y / view.y * 2.0, 0.0, 1.0);
  gl_PointSize = ceil(size) + 2.0;
  center = vec2(place.x, view.y - place.y); color = ink; side = size;
}`;
// Graphics cards round a point's size, which leaves seams between dots of 1.8 pixels. So the points are drawn too big
// and cut to size here: a pixel belongs to the dot that covers its centre, as when the browser scales the image.
const FRAGMENT = `
precision highp float;
varying vec3 color; varying vec2 center; varying float side;
void main() {
  vec2 off = gl_FragCoord.xy - center;
  if (off.x < -side / 2.0 || off.x >= side / 2.0 || off.y <= -side / 2.0 || off.y > side / 2.0) discard;
  gl_FragColor = vec4(color, 1.0);
}`;

const smooth = (p: number) => p * p * p * (p * (p * 6 - 15) + 10);

/** Brings the portrait to life. Returns null, leaving the image as it is, when WebGL is not available. */
export const createField = async (hero: HTMLElement, image: HTMLImageElement): Promise<Field | null> => {
  await image.decode();
  const cols = image.naturalWidth;
  const rows = image.naturalHeight;
  const reader = document.createElement("canvas");
  reader.width = cols;
  reader.height = rows;
  const pen = reader.getContext("2d");
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { antialias: false, depth: false });
  if (!pen || !gl) return null;

  pen.drawImage(image, 0, 0);
  const pixels = pen.getImageData(0, 0, cols, rows).data;
  const dots: number[] = [];
  for (let i = 0; i < cols * rows; i++) if (pixels[i * 4] < 128) dots.push(i);
  const count = dots.length;

  const home = new Float32Array(count * 2); // where each dot belongs, in canvas pixels
  const shift = new Float32Array(count * 2); // how far from there it is
  const speed = new Float32Array(count * 2);
  const place = new Float32Array(count * 2); // what is drawn
  const away = new Int8Array(count); // more than 0: the dot is off being part of a word
  const temper = Float32Array.from({ length: count }, () => 0.55 + Math.random() * 0.9); // some hurry home, some dawdle
  const give = Float32Array.from({ length: count }, () => 0.05 + 0.95 * Math.random() ** 1.6); // and most hardly budge, like sand

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const at = {
    place: gl.getAttribLocation(program, "place"),
    size: gl.getAttribLocation(program, "size"),
    ink: gl.getAttribLocation(program, "ink"),
    view: gl.getUniformLocation(program, "view"),
  };
  const dotBuffer = gl.createBuffer();
  const flyerBuffer = gl.createBuffer();

  let scale = 1; // canvas pixels per CSS pixel
  let dotSize = 1;
  let portrait = { x: 0, y: 0, width: 0 }; // in canvas pixels
  let origin = { x: 0, y: 0 }; // the canvas's corner on the page, in CSS pixels
  let pointer: { x: number; y: number; vx: number; vy: number; time: number } | null = null;
  let trade: (Exchange & { flyers: Flyer[]; start: number; rgb: number[]; end: number }) | null = null;
  let flying = new Float32Array(0);
  let running = false;
  let last = 0;
  let lost = false;

  const draw = (ms: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at.view, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);

    for (let i = 0; i < count; i++) {
      place[i * 2] = away[i] > 0 ? -99 : home[i * 2] + shift[i * 2];
      place[i * 2 + 1] = home[i * 2 + 1] + shift[i * 2 + 1];
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, place, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(at.place);
    gl.vertexAttribPointer(at.place, 2, gl.FLOAT, false, 0, 0);
    gl.disableVertexAttribArray(at.size);
    gl.disableVertexAttribArray(at.ink);
    gl.vertexAttrib1f(at.size, dotSize);
    gl.vertexAttrib3f(at.ink, 0, 0, 0);
    gl.drawArrays(gl.POINTS, 0, count);

    if (!trade) return;
    const grain = trade.size * scale;
    let n = 0;
    for (const f of trade.flyers) {
      const p = (ms - f.start) / f.life;
      if (p < 0 || f.gone) continue;
      const e = smooth(Math.min(1, p));
      // Once in the portrait, a grain moves with the dot it has become.
      const dot = f.landed && f.inbound && f.site >= 0 ? f.site * 2 : -1;
      const toWord = f.inbound ? 1 - e : e; // 1 as part of a word, 0 as part of the portrait
      const warmth = f.inbound ? 1 - Math.max(0, ms - f.start - f.life) / COOL : Math.min(1, e * 2);
      flying[n++] = f.from[0] + (f.to[0] - f.from[0]) * e + (dot < 0 ? 0 : shift[dot]);
      flying[n++] = f.from[1] + (f.to[1] - f.from[1]) * e - Math.sin(Math.PI * e) * f.lift + (dot < 0 ? 0 : shift[dot + 1]);
      flying[n++] = dotSize + (grain - dotSize) * toWord;
      for (const channel of trade.rgb) flying[n++] = channel * Math.max(0, warmth);
    }
    if (!n) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, flyerBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, flying.subarray(0, n), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(at.size);
    gl.enableVertexAttribArray(at.ink);
    gl.vertexAttribPointer(at.place, 2, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(at.size, 1, gl.FLOAT, false, 24, 8);
    gl.vertexAttribPointer(at.ink, 3, gl.FLOAT, false, 24, 12);
    gl.drawArrays(gl.POINTS, 0, n / 6);
  };

  /** Moves the dots on by dt seconds; returns whether any is still moving enough to see. */
  const move = (dt: number) => {
    const reach = portrait.width * 0.17;
    const push = 2.4 * STIFFNESS * reach;
    let moving = false;
    for (let i = 0; i < count; i++) {
      const x = i * 2;
      const y = x + 1;
      let ax = -STIFFNESS * temper[i] * shift[x];
      let ay = -STIFFNESS * temper[i] * shift[y];
      if (pointer) {
        const dx = home[x] + shift[x] - pointer.x;
        const dy = home[y] + shift[y] - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach * reach) {
          const d = Math.sqrt(d2) || 1;
          const near = 1 - d / reach;
          ax += give[i] * ((dx / d) * push * near * near + pointer.vx * near * 14); // aside, and a little along with the pointer
          ay += give[i] * ((dy / d) * push * near * near + pointer.vy * near * 14);
        }
      }
      speed[x] = (speed[x] + ax * dt) * Math.exp(-DAMPING * dt);
      speed[y] = (speed[y] + ay * dt) * Math.exp(-DAMPING * dt);
      shift[x] += speed[x] * dt;
      shift[y] += speed[y] * dt;
      if (!moving && Math.abs(speed[x]) + Math.abs(speed[y]) + Math.abs(ax) * 0.02 + Math.abs(ay) * 0.02 > 2) moving = true;
    }
    return moving;
  };

  const finish = () => {
    if (!trade) return;
    const { onEnd } = trade;
    trade = null;
    away.fill(0);
    onEnd();
  };

  const frame = (now: number) => {
    if (lost) return;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (pointer) {
      // The pointer's push along its path dies out when it stops.
      const fade = Math.exp(-9 * dt);
      pointer.vx *= fade;
      pointer.vy *= fade;
    }
    let ms = 0;
    if (trade) {
      ms = now - trade.start;
      for (const f of trade.flyers) {
        if (f.gone) continue;
        if (!f.left && ms >= f.start) {
          f.left = true;
          if (!f.inbound) away[f.site]++;
        }
        if (!f.landed && ms >= f.start + f.life) {
          f.landed = true;
          if (f.inbound && f.site >= 0) away[f.site]--;
        }
        if (ms >= f.start + f.life + (f.inbound ? COOL : LINGER)) f.gone = true;
      }
      trade.onFrame(ms);
      if (trade && ms >= trade.end) finish();
    }
    const moving = move(dt);
    if (!moving && !pointer) {
      shift.fill(0);
      speed.fill(0);
    }
    draw(ms);
    running = moving || trade !== null;
    if (running) requestAnimationFrame(frame);
  };
  const wake = () => {
    if (running || lost) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  };

  // The canvas spans the page's width, so grains have room on both sides without making the page scroll. Dots sit on
  // the same screen pixels as the image's: its edges are rounded the way the browser rounds them.
  const layout = () => {
    finish();
    const frameBox = hero.getBoundingClientRect();
    const box = image.getBoundingClientRect();
    scale = devicePixelRatio || 1;
    origin = { x: 0, y: Math.floor((frameBox.top + scrollY) * scale) / scale };
    canvas.width = Math.floor(document.documentElement.clientWidth * scale);
    canvas.height = Math.ceil(frameBox.height * scale);
    Object.assign(canvas.style, {
      left: `${-frameBox.left}px`,
      top: `${origin.y - (frameBox.top + scrollY)}px`,
      width: `${canvas.width / scale}px`,
      height: `${canvas.height / scale}px`,
    });
    const left = Math.round(box.left * scale);
    const right = Math.round(box.right * scale);
    portrait = { x: left, y: Math.round((box.top + scrollY - origin.y) * scale), width: right - left };
    dotSize = portrait.width / cols;
    dots.forEach((dot, i) => {
      home[i * 2] = portrait.x + ((dot % cols) + 0.5) * dotSize;
      home[i * 2 + 1] = portrait.y + (Math.floor(dot / cols) + 0.5) * dotSize;
    });
    draw(0);
  };

  const point = (event: PointerEvent) => {
    const x = event.clientX * scale;
    const y = (event.clientY + scrollY - origin.y) * scale;
    const reach = portrait.width * 0.25;
    const near =
      x > portrait.x - reach && x < portrait.x + portrait.width + reach && y > portrait.y - reach && y < portrait.y + portrait.width + reach;
    if (!near) return release();
    const time = event.timeStamp;
    const gap = pointer ? Math.max(4, time - pointer.time) / 1000 : 0;
    const limit = portrait.width * 4;
    const pace = (to: number, from: number) => Math.max(-limit, Math.min(limit, (to - from) / gap));
    pointer = { x, y, time, vx: pointer ? pace(x, pointer.x) : 0, vy: pointer ? pace(y, pointer.y) : 0 };
    wake();
  };
  const release = () => {
    if (!pointer) return;
    pointer = null;
    wake();
  };

  canvas.className = "grains";
  canvas.setAttribute("aria-hidden", "true");
  hero.append(canvas);
  layout();
  image.closest("figure")?.classList.add("is-live");
  new ResizeObserver(layout).observe(hero);
  addEventListener("resize", layout);
  hero.addEventListener("pointermove", point, { passive: true });
  hero.addEventListener("pointerdown", point, { passive: true });
  hero.addEventListener("pointerleave", release);
  hero.addEventListener("pointercancel", release);
  hero.addEventListener("pointerup", (event) => event.pointerType !== "mouse" && release());
  canvas.addEventListener("webglcontextlost", () => {
    lost = true;
    finish();
    image.closest("figure")?.classList.remove("is-live");
    canvas.remove();
  });

  return {
    exchange: (next) => {
      if (lost || !next.leaving.length || !next.arriving.length) return false;
      finish();
      const toCanvas = (grain: Grain): [number, number] => [grain.x * scale, (grain.y + scrollY - origin.y) * scale];
      const spot = (i: number): [number, number] => [home[i * 2], home[i * 2 + 1]];
      const stray = () => portrait.width * (Math.random() * 0.34 - 0.06);

      // The dots that will form the new word: the portrait frays on the side that faces the headline.
      const taken = new Set<number>();
      while (taken.size < Math.min(next.arriving.length, count >> 1)) {
        const i = Math.floor(Math.random() * count);
        if (Math.random() < (1 - (dots[i] % cols) / cols) ** 5) taken.add(i);
      }
      const sites = [...taken];
      const flyers: Flyer[] = [];
      next.arriving.slice(0, sites.length).forEach((grain, i) => {
        const life = 720 + Math.random() * 300;
        const start = Math.max(0, next.lands(grain) - life);
        flyers.push({ from: spot(sites[i]), to: toCanvas(grain), start, life, lift: stray(), inbound: false, site: sites[i], left: false, landed: false, gone: false });
      });
      // Each gap gets a grain back from the old word. Spare grains melt into the portrait.
      for (let i = 0; i < Math.max(next.leaving.length, sites.length); i++) {
        const grain = next.leaving[i % next.leaving.length];
        const site = i < sites.length ? sites[i] : -1;
        const target = site >= 0 ? site : Math.floor(Math.random() * count);
        const life = 820 + Math.random() * 420;
        flyers.push({ from: toCanvas(grain), to: spot(target), start: next.departs(grain), life, lift: stray(), inbound: true, site, left: false, landed: false, gone: false });
      }
      flying = new Float32Array(flyers.length * 6);
      trade = {
        ...next,
        flyers,
        start: performance.now(),
        rgb: (next.color.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map((channel) => Number(channel) / 255),
        end: Math.max(...flyers.map((f) => f.start + f.life + (f.inbound ? COOL : LINGER))),
      };
      wake();
      return true;
    },
  };
};
