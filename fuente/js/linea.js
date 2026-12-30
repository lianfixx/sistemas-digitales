// Reparte N puntos a la misma distancia sobre un trazo SVG. El navegador también lo sabe hacer, pero mide
// cada punto desde el principio y en un teléfono tardaba casi dos segundos. Esto lo hace de una pasada.
const PASOS = 40;   // tramos rectos por curva, más que suficientes para una caja de 240 × 160

function arco(x0, y0, rx, ry, giro, largo, barrido, x, y, linea) {
  const f = giro * Math.PI / 180, cf = Math.cos(f), sf = Math.sin(f), dx = (x0 - x) / 2, dy = (y0 - y) / 2;
  const u = cf * dx + sf * dy, v = -sf * dx + cf * dy, l = (u / rx) ** 2 + (v / ry) ** 2;
  if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
  const q = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * v * v - ry * ry * u * u) / (rx * rx * v * v + ry * ry * u * u))) * (largo === barrido ? -1 : 1);
  const a = q * rx * v / ry, b = -q * ry * u / rx, cx = cf * a - sf * b + (x0 + x) / 2, cy = sf * a + cf * b + (y0 + y) / 2;
  const w0 = Math.atan2((v - b) / ry, (u - a) / rx); let w = Math.atan2((-v - b) / ry, (-u - a) / rx) - w0;
  if (barrido && w < 0) w += 2 * Math.PI; if (!barrido && w > 0) w -= 2 * Math.PI;
  const n = PASOS * 3;
  for (let i = 1; i <= n; i++) { const t = w0 + w * i / n, c = rx * Math.cos(t), s = ry * Math.sin(t); linea.push(cf * c - sf * s + cx, sf * c + cf * s + cy); }
}

/** Convierte el trazo en una línea de muchos tramos rectos, [x, y, x, y…]. */
function enderezar(d) {
  const p = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g), linea = [];
  let i = 0, o = '', x = 0, y = 0, cx = 0, cy = 0;
  const n = () => Number(p[i++]);
  const curva = (x1, y1, x2, y2, x3, y3) => {
    for (let k = 1; k <= PASOS; k++) {
      const t = k / PASOS, m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, e = t * t * t;
      linea.push(a * x + b * x1 + c * x2 + e * x3, a * y + b * y1 + c * y2 + e * y3);
    }
    cx = x2; cy = y2; x = x3; y = y3;
  };
  while (i < p.length) {
    if (/[a-zA-Z]/.test(p[i])) o = p[i++];
    const r = o === o.toLowerCase(), bx = r ? x : 0, by = r ? y : 0;
    switch (o.toUpperCase()) {
      case 'M': case 'L': x = bx + n(); y = by + n(); linea.push(x, y); if (o === 'M') o = 'L'; else if (o === 'm') o = 'l'; break;
      case 'H': x = bx + n(); linea.push(x, y); break;
      case 'V': y = by + n(); linea.push(x, y); break;
      case 'C': curva(bx + n(), by + n(), bx + n(), by + n(), bx + n(), by + n()); continue;
      case 'S': curva(2 * x - cx, 2 * y - cy, bx + n(), by + n(), bx + n(), by + n()); continue;
      case 'Q': { const qx = bx + n(), qy = by + n(), fx = bx + n(), fy = by + n(); curva(x + (qx - x) * 2 / 3, y + (qy - y) * 2 / 3, fx + (qx - fx) * 2 / 3, fy + (qy - fy) * 2 / 3, fx, fy); break; }
      case 'A': { const rx = n(), ry = n(), g = n(), l = n(), b = n(), fx = bx + n(), fy = by + n(); arco(x, y, rx, ry, g, l === 1, b === 1, fx, fy, linea); x = fx; y = fy; break; }
      default: throw new Error(`Trazo con una orden que no conozco, ${o}`);
    }
    cx = x; cy = y;   // S solo refleja el control de una C o de otra S
  }
  return linea;
}

/** N puntos a la misma distancia, en [x, y, x, y…]. */
export function repartir(d, N) {
  const l = enderezar(d), n = l.length / 2, largo = new Float64Array(n), r = new Float64Array(N * 2);
  for (let i = 1; i < n; i++) largo[i] = largo[i - 1] + Math.hypot(l[i * 2] - l[i * 2 - 2], l[i * 2 + 1] - l[i * 2 - 1]);
  for (let k = 0, i = 1; k < N; k++) {
    const m = largo[n - 1] * k / (N - 1); while (i < n - 1 && largo[i] < m) i++;
    const t = (m - largo[i - 1]) / ((largo[i] - largo[i - 1]) || 1);
    r[k * 2] = l[i * 2 - 2] + (l[i * 2] - l[i * 2 - 2]) * t; r[k * 2 + 1] = l[i * 2 - 1] + (l[i * 2 + 1] - l[i * 2 - 1]) * t;
  }
  return r;
}
