// Dos trazos: el monograma SD en 3D, que se vuelve a dibujar en cada parte de la página.
import * as THREE from 'three';
import { FIGURAS } from './figuras.js';
import { repartir } from './linea.js';

const N = 260;          // puntos por trazo
const LADOS = 24;       // lados del tubo
const REMATE = 6;       // anillos para redondear apenas cada corte
const vaiven = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

function muestrear(d, z = 0) {
  const p = repartir(d, N), r = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { r[i * 3] = p[i * 2] - 120; r[i * 3 + 1] = 80 - p[i * 2 + 1]; r[i * 3 + 2] = z; }
  return r;
}

// Tejido del cable: dos familias de hilos en diagonal que pasan una sobre otra.
// Se calcula aquí para no cargar imágenes: relieve (normales) y tono (huecos más oscuros).
function tejido(max) {
  const T = 128, alt = new Float32Array(T * T), frac = v => v - Math.floor(v);
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const u = x / T, v = y / T, a = u + v, b = u - v + 1, arriba = (Math.floor(a) + Math.floor(b)) % 2 === 0;
    const w = (arriba ? frac(a) : frac(b)) * 2 - 1, l = (arriba ? frac(b) : frac(a)) * 2 - 1;
    const hebra = .06 * Math.cos(w * Math.PI * 3);   // hebras dentro de cada hilo
    alt[y * T + x] = Math.sqrt(Math.max(0, 1 - w * w * .96)) * (1 - .55 * l * l) + hebra;
  }
  const nor = new Uint8Array(T * T * 4), ton = new Uint8Array(T * T * 4), en = (x, y) => alt[((y + T) % T) * T + (x + T) % T];
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const o = (y * T + x) * 4, dx = (en(x - 1, y) - en(x + 1, y)) * 7, dy = (en(x, y - 1) - en(x, y + 1)) * 7, l = Math.hypot(dx, dy, 1);
    nor[o] = (dx / l * .5 + .5) * 255; nor[o + 1] = (dy / l * .5 + .5) * 255; nor[o + 2] = (1 / l * .5 + .5) * 255; nor[o + 3] = 255;
    ton[o] = ton[o + 1] = ton[o + 2] = 255 * (.62 + .38 * Math.min(1, alt[y * T + x] * 1.25)); ton[o + 3] = 255;
  }
  return [nor, ton].map(d => {
    const t = new THREE.DataTexture(d, T, T); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.anisotropy = max; t.needsUpdate = true; return t;
  });
}
const HILOS = 9;        // hilos alrededor del cable
const FUNDA = 7;        // puntos cubiertos por la funda negra de cada extremo
const COS = Float32Array.from({ length: LADOS + 1 }, (_, j) => Math.cos(j / LADOS * Math.PI * 2)), SEN = Float32Array.from({ length: LADOS + 1 }, (_, j) => Math.sin(j / LADOS * Math.PI * 2));

class Trazo {
  constructor(material, fundas = [true, true]) {
    this.pos = new Float32Array(N * 3);
    this.desde = new Float32Array(N * 3);
    this.hasta = new Float32Array(N * 3);
    this.mov = new Float32Array(N * 3);   // desplazamiento elástico
    this.vel = new Float32Array(N * 3);
    const anillos = N + REMATE * 2, V = LADOS + 1, v = anillos * V + 2;
    this.P = new THREE.BufferAttribute(new Float32Array(v * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.Q = new THREE.BufferAttribute(new Float32Array(v * 3), 3).setUsage(THREE.DynamicDrawUsage);
    const idx = [];
    for (let i = 0; i < anillos - 1; i++) for (let j = 0; j < LADOS; j++) {
      const a = i * V + j, b = a + 1, c = a + V, d = b + V;
      idx.push(a, b, c, b, d, c);
    }
    const ini = anillos * V, fin = ini + 1, u = (anillos - 1) * V;
    for (let j = 0; j < LADOS; j++) {
      idx.push(ini, j + 1, j);
      idx.push(fin, u + j, u + j + 1);
    }
    this.UV = new THREE.BufferAttribute(new Float32Array(v * 2), 2).setUsage(THREE.DynamicDrawUsage);
    this.tono = new THREE.BufferAttribute(new Float32Array(v * 3), 3);
    this.funda = k => { const i = k < ini ? k / V | 0 : k === ini ? 0 : anillos - 1; return (fundas[0] && i < REMATE + FUNDA) || (fundas[1] && i >= anillos - REMATE - FUNDA); };
    const g = new THREE.BufferGeometry();
    g.setAttribute('uv', this.UV); g.setAttribute('color', this.tono);
    g.setAttribute('position', this.P); g.setAttribute('normal', this.Q); g.setIndex(idx);
    this.malla = new THREE.Mesh(g, material);
    this.malla.castShadow = true; this.malla.receiveShadow = true; this.malla.frustumCulled = false;
    this.tan = new Float32Array(N * 3); this.nor = new Float32Array(N * 3);
  }

  // Hilo del color elegido; las fundas de los extremos siempre van en tinta.
  pintar(color) {
    const c = new THREE.Color(color), n = this.tono.count;
    for (let k = 0; k < n; k++) this.funda(k) ? this.tono.setXYZ(k, .018, .018, .018) : this.tono.setXYZ(k, c.r, c.g, c.b);
    this.tono.needsUpdate = true;
  }

  // Tubo sobre la línea actual. `onda` recorre el trazo una vez, al despertar.
  tejer(radio, onda) {
    const p = this.pos, m = this.mov, c = this.c || (this.c = new Float32Array(N * 3));
    for (let i = 0; i < N * 3; i++) c[i] = p[i] + m[i];
    if (onda < 1.3) for (let i = 0; i < N; i++) { const d = i / (N - 1) - onda; c[i * 3 + 2] += 17 * Math.exp(-d * d * 60); }
    const T = this.tan, K = this.nor;
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 1) * 3, b = Math.min(N - 1, i + 1) * 3;
      let x = c[b] - c[a], y = c[b + 1] - c[a + 1], z = c[b + 2] - c[a + 2];
      const l = Math.hypot(x, y, z) || 1e-6; T[i * 3] = x / l; T[i * 3 + 1] = y / l; T[i * 3 + 2] = z / l;
    }
    // Marco por transporte paralelo: evita que el tubo se tuerza.
    let nx = -T[1], ny = T[0], nz = 0, l0 = Math.hypot(nx, ny) || 1; nx /= l0; ny /= l0;
    for (let i = 0; i < N; i++) {
      const tx = T[i * 3], ty = T[i * 3 + 1], tz = T[i * 3 + 2], d = nx * tx + ny * ty + nz * tz;
      nx -= d * tx; ny -= d * ty; nz -= d * tz;
      const l = Math.hypot(nx, ny, nz);
      if (l < 1e-4) { nx = -ty; ny = tx; nz = 0; } else { nx /= l; ny /= l; nz /= l; }
      K[i * 3] = nx; K[i * 3 + 1] = ny; K[i * 3 + 2] = nz;
    }
    const V = LADOS + 1, U = this.UV.array, vuelta = 2 * Math.PI * radio / HILOS * 1.25;
    let recorrido = 0;
    const P = this.P.array, Q = this.Q.array, anillos = N + REMATE * 2, bisel = radio * .42;
    for (let s = 0; s < anillos; s++) {
      let i = limitar(s - REMATE, 0, N - 1), r = radio, av = 0, inc = 0;
      if (s < REMATE || s >= N + REMATE) {
        const q = s < REMATE ? (REMATE - s) / REMATE : (s - N - REMATE + 1) / REMATE, w = q * Math.PI / 2;
        const lado = s < REMATE ? -1 : 1;
        r = radio - bisel + Math.cos(w) * bisel; av = lado * Math.sin(w) * bisel; inc = lado * Math.sin(w);
      }
      if (s > REMATE && s < N + REMATE) recorrido += Math.hypot(c[i * 3] - c[i * 3 - 3], c[i * 3 + 1] - c[i * 3 - 2], c[i * 3 + 2] - c[i * 3 - 1]);
      const o = i * 3, tx = T[o], ty = T[o + 1], tz = T[o + 2], ax = K[o], ay = K[o + 1], az = K[o + 2];
      const bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax, k = Math.sqrt(1 - inc * inc);
      for (let j = 0; j < V; j++) {
        const cs = COS[j], sn = SEN[j], v = (s * V + j) * 3, w = (s * V + j) * 2;
        U[w] = j / LADOS * HILOS; U[w + 1] = recorrido / vuelta;
        const x = ax * cs + bx * sn, y = ay * cs + by * sn, z = az * cs + bz * sn;
        P[v] = c[o] + tx * av + x * r; P[v + 1] = c[o + 1] + ty * av + y * r; P[v + 2] = c[o + 2] + tz * av + z * r;
        Q[v] = x * k + tx * inc; Q[v + 1] = y * k + ty * inc; Q[v + 2] = z * k + tz * inc;
      }
    }
    for (const [v, o, s] of [[anillos * V, 0, -1], [anillos * V + 1, (N - 1) * 3, 1]])
      for (let e = 0; e < 3; e++) { P[v * 3 + e] = c[o + e] + T[o + e] * s * bisel; Q[v * 3 + e] = T[o + e] * s; }
    this.P.needsUpdate = this.Q.needsUpdate = this.UV.needsUpdate = true;
  }
}

// Estudio de luz: cuarto blanco con dos difusores grandes, como en foto de producto.
function luzDeEstudio(renderer) {
  const s = new THREE.Scene(), caja = new THREE.BoxGeometry(1, 1, 1);
  const pieza = (i, x, y, z, a, b, c) => {
    const m = new THREE.Mesh(caja, new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.scale.set(a, b, c); s.add(m);
  };
  pieza(.62, 0, 0, 0, 24, 24, 24);
  pieza(7, -5, 9, 5, 9, .2, 6);
  pieza(3.2, 10, 1, 3, .2, 9, 5);
  pieza(.22, 0, -10, 0, 20, .2, 20);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, .035).texture;
  g.dispose(); return t;
}

const respiro = () => new Promise(r => setTimeout(r));   // deja que la página atienda un toque entre paso y paso
/** Los programas de la tarjeta gráfica se preparan aparte. Mientras tanto la página ya se usa, con el dibujo plano. */
export async function iniciar({ lienzo, anclas, color, quieto, alLlegar = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.shadowMap.autoUpdate = false;   // la sombra solo se rehace cuando cambia la figura
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.debug.checkShaderErrors = false;
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(26, 1, 10, 9000);
  escena.environment = luzDeEstudio(renderer); escena.environmentIntensity = .82;

  await respiro();
  const [relieve, tono] = tejido(renderer.capabilities.getMaxAnisotropy());
  const material = new THREE.MeshPhysicalMaterial({
    vertexColors: true, map: tono, normalMap: relieve, normalScale: new THREE.Vector2(.9, .9),
    roughness: .74, sheen: .5, sheenRoughness: .45, sheenColor: new THREE.Color(1, 1, 1),
  });
  const A = new Trazo(material), B = new Trazo(material);
  A.pintar(color); B.pintar(color); await respiro();
  const raiz = new THREE.Group(), giro = new THREE.Group();
  giro.add(A.malla, B.malla); raiz.add(giro); escena.add(raiz);

  const sol = new THREE.DirectionalLight(0xffffff, 1.5);
  sol.position.set(-90, 170, 230); sol.castShadow = true;
  Object.assign(sol.shadow.camera, { left: -200, right: 200, top: 170, bottom: -170, near: 40, far: 520 });
  sol.shadow.mapSize.set(1024, 1024); sol.shadow.radius = 14; sol.shadow.blurSamples = 20; sol.shadow.bias = -.0004;
  raiz.add(sol, sol.target);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(330, 260), new THREE.ShadowMaterial({ opacity: .13 }));
  pared.position.z = -17; pared.receiveShadow = true; raiz.add(pared);

  const guardadas = {}, datos = k => guardadas[k] ||= { a: muestrear(FIGURAS[k].a), b: muestrear(FIGURAS[k].b, FIGURAS[k].zb || 0), grosor: FIGURAS[k].grosor };

  let actual = 'sd', t0 = -1, dur = 1150, radio = FIGURAS.sd.grosor, r0 = radio, r1 = radio;
  let nace = quieto ? 1 : 0, nacio = -1, ancho = 0, alto = 0, arriba = 0, lugar = -1, ultimo = 0, pedido = 0;
  const puntero = { x: 0, y: 0, dentro: false, gx: 0, gy: 0 };
  { const d = datos('sd'); A.pos.set(d.a); B.pos.set(d.b); A.hasta.set(d.a); B.hasta.set(d.b); }
  let cambio = true, X = 0, Y = 0, E = 1, ox = 0, oy = 0;   // si la figura cambió, dónde está el objeto y dónde empieza el lienzo

  let nitidez = 0, W = 0, H = 0;
  const marco = document.body, barra = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav')) || 0;
  const caja = e => { const r = e.getBoundingClientRect(); return { left: r.left, width: r.width, height: r.height, top: r.top - arriba, bottom: r.bottom - arriba }; };
  const cabe = r => Math.min(r.width / 240, r.height / 160);
  function medir() {
    arriba = barra(); ancho = document.documentElement.clientWidth;
    lienzo.style.width = `${ancho}px`; lienzo.style.minHeight = '0'; alto = lienzo.offsetHeight;   // el lienzo empieza bajo la barra
    // En una pantalla muy baja el objeto puede ser más alto que la pantalla. El lienzo crece lo que haga falta.
    const h = Math.max(alto, Math.ceil(215 * Math.max(...anclas.map(e => cabe(caja(e)))))), n = Math.min(devicePixelRatio, 2, Math.sqrt(8.3e6 / (ancho * h)));   // tope de puntos para monitores enormes
    lienzo.style.minHeight = `${h}px`;
    if (ancho !== W || h !== H || n !== nitidez) { W = ancho; H = h; nitidez = n; renderer.setPixelRatio(n); renderer.setSize(W, H, false); }
    pedir();
  }

  // El lienzo vive dentro del hueco donde está el objeto, así el navegador lo mueve junto con el texto al bajar
  // y no hay que dibujarlo otra vez. Solo se suelta mientras el objeto viaja de un hueco al otro.
  function acomodar(hueco, r) {
    const casa = hueco || marco; if (lienzo.parentNode !== casa) { casa.append(lienzo); lienzo.classList.toggle('suelto', !hueco); }
    // Solo depende del tamaño del hueco. Mientras la página baja no se escribe nada.
    const x = hueco ? Math.floor(r.left + (r.width - W) / 2) - r.left - hueco.clientLeft : 0, y = hueco ? Math.round((r.height - H) / 2) - hueco.clientTop : arriba;
    if (lienzo.dataset.en !== `${x} ${y}`) { lienzo.dataset.en = `${x} ${y}`; lienzo.style.left = `${x}px`; lienzo.style.top = `${y}px`; }
    ox = hueco ? r.left + hueco.clientLeft + x : 0; oy = hueco ? r.top + hueco.clientTop + y : 0;
  }

  // Cada ancla es un hueco real de la página. Entre dos huecos vecinos que se ven a la vez el objeto
  // viaja con el scroll. Si el anterior ya salió de la pantalla, aparece directo en el siguiente.
  function colocar() {
    const c = anclas.map(caja);
    let i = 0, f = 0;
    for (let k = 1; k < c.length; k++) {
      if (c[k].top >= alto * .98) break;
      const antes = c[k - 1].bottom > 0 && c[k - 1].top < alto;
      const g = antes && k === 1 ? vaiven(limitar((alto * .86 - c[k].top) / (alto * .62), 0, 1)) : 1;
      i = g < 1 ? k - 1 : k; f = g < 1 ? g : 0;
    }
    const h = c[i], p = c[Math.min(i + 1, c.length - 1)], mez = (x, y) => x + (y - x) * f;
    E = mez(cabe(h), cabe(p)); X = mez(h.left + h.width / 2, p.left + p.width / 2) - ancho / 2; Y = alto / 2 - mez(h.top + h.height / 2, p.top + p.height / 2);
    const sitio = f > .5 ? i + 1 : i, mudanza = sitio !== lugar;
    acomodar(f > 0 ? null : anclas[i], h);
    // Se mueve la cámara y no el objeto. Se ve igual, y la sombra y el tejido sirven mientras la figura no cambie.
    const lejos = alto / 2 / Math.tan(13 * Math.PI / 180) / E;
    camara.fov = 26; camara.aspect = ancho / alto; camara.near = 10 / E; camara.far = lejos + 3000 / E; camara.position.set(-X / E, -Y / E, lejos);
    camara.setViewOffset(ancho, alto, ox, oy, W, H);
    if (mudanza) { const salto = lugar >= 0 && !(sitio < 2 && lugar < 2); lugar = sitio; alLlegar(sitio, salto); }
  }

  function cuadro(ms) {
    pedido = 0;
    const dt = limitar((ms - ultimo) / 1000, .001, .034); ultimo = ms;
    let vivo = false;
    if (nace < 1) { if (nacio < 0) nacio = ms; nace = limitar((ms - nacio - 80) / 1700, 0, 1); vivo = cambio = true; }
    if (t0 >= 0 || t0 === -2) {
      if (t0 === -2) t0 = ms;
      const t = quieto ? 1 : limitar((ms - t0) / dur, 0, 1); vivo = vivo || t < 1;
      radio = r0 + (r1 - r0) * vaiven(t);
      for (const [T, signo] of [[A, 1], [B, -1]]) for (let i = 0; i < N; i++) {
        const u = i / (N - 1), k = vaiven(limitar(t * 1.42 - u * .42, 0, 1)), arco = Math.sin(k * Math.PI) * 26 * signo;
        for (let e = 0; e < 3; e++) T.pos[i * 3 + e] = T.desde[i * 3 + e] + (T.hasta[i * 3 + e] - T.desde[i * 3 + e]) * k;
        T.pos[i * 3 + 2] += arco;
      }
      cambio = true;
      if (t >= 1) t0 = -1;
    }
    colocar();
    const px = (puntero.x - ancho / 2 - X) / E, py = (alto / 2 + arriba - puntero.y - Y) / E;
    const cerca = puntero.dentro && Math.abs(px) < 170 && Math.abs(py) < 130;
    const mx = quieto || !puntero.dentro ? 0 : limitar(px / 240, -1, 1), my = quieto || !puntero.dentro ? 0 : limitar(py / 240, -1, 1);
    puntero.gx += (mx - puntero.gx) * (1 - Math.exp(-dt * 5)); puntero.gy += (my - puntero.gy) * (1 - Math.exp(-dt * 5));
    if (Math.abs(mx - puntero.gx) + Math.abs(my - puntero.gy) > .002) vivo = cambio = true;
    giro.rotation.set(-.05 - puntero.gy * .3, puntero.gx * .46, 0);   // en reposo mira de frente, con sus líneas derechas
    if (!quieto) for (const T of [A, B]) {
      if (!cerca && !T.inquieto) continue;   // nadie lo toca y ya se calmó
      let energia = 0; const p = T.pos, m = T.mov, w = T.vel;
      for (let o = 0; o < N * 3; o += 3) {
        const dx = p[o] - px, dy = p[o + 1] - py, d2 = dx * dx + dy * dy, f = cerca ? Math.exp(-d2 / 620) * 15 : 0, d = Math.sqrt(d2) || 1;
        for (let c = 0; c < 3; c++) {
          const v = o + c, q = c === 0 ? dx / d * f * .75 : c === 1 ? dy / d * f * .75 : f * .9;
          w[v] += ((q - m[v]) * 150 - w[v] * 13) * dt; m[v] += w[v] * dt;
          energia = Math.max(energia, Math.abs(w[v]), Math.abs(q - m[v]));
        }
      }
      T.inquieto = energia > .03; if (T.inquieto || cerca) cambio = true; if (T.inquieto) vivo = true;
    }
    const v = vaiven(nace);   // el logotipo plano gana volumen sin moverse de su lugar
    giro.rotation.x *= v; giro.rotation.y *= v; pared.material.opacity = .13 * v;
    material.normalScale.setScalar(.9 * v); material.sheen = Math.max(.001, .5 * v);   // en cero la tarjeta gráfica tendría que preparar otro programa
    if (cambio) { const onda = quieto ? 2 : -.3 + nace * 1.7; A.tejer(radio, onda); B.tejer(radio, onda - .12); renderer.shadowMap.needsUpdate = true; cambio = false; }
    const visible = Y < alto / 2 + 110 * E && Y > -alto / 2 - 110 * E;
    if (visible || cuadro.visto) renderer.render(escena, camara);
    cuadro.visto = visible;
    if (vivo) pedir();
  }
  const pedir = () => { if (!pedido) { pedido = requestAnimationFrame(cuadro); if (performance.now() - ultimo > 200) ultimo = performance.now() - 16; } };

  addEventListener('resize', medir); { const ro = new ResizeObserver(medir); anclas.forEach(a => ro.observe(a)); } addEventListener('scroll', pedir, { passive: true });
  if (matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', v => { puntero.x = v.clientX; puntero.y = v.clientY; puntero.dentro = true; pedir(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { puntero.dentro = false; pedir(); });
  }
  // Si el teléfono le quita la tarjeta gráfica a la página, regresa el dibujo plano y no queda un cuadro negro.
  lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); document.documentElement.classList.remove('con-3d'); });
  lienzo.addEventListener('webglcontextrestored', () => { document.documentElement.classList.add('con-3d'); nitidez = 0; cambio = true; medir(); });
  sol.shadow.camera.updateProjectionMatrix(); material.normalScale.setScalar(0); material.sheen = .001;
  medir(); cancelAnimationFrame(pedido); pedido = 1;   // nada se dibuja hasta que todo está listo
  await renderer.compileAsync(escena, camara).catch(() => {});
  pedido = 0; pedir();

  return {
    // `ya` cambia la figura sin transición, para cuando el objeto está fuera de la pantalla.
    figura(n, ya = false) {
      if (n === actual) return;
      actual = n; const d = datos(n); cambio = true;
      A.desde.set(A.pos); B.desde.set(B.pos); A.hasta.set(d.a); B.hasta.set(d.b);
      r0 = radio; r1 = d.grosor; t0 = -2;
      if (ya) { A.pos.set(d.a); B.pos.set(d.b); radio = d.grosor; t0 = -1; }
      pedir();
    },
    color(c) { A.pintar(c); B.pintar(c); cambio = true; pedir(); },
    pedir,
  };
}
