// Los dos trazos de cada figura, en una caja de 240 × 160. Alimentan el 3D y el dibujo plano.
// `a` y `b` son los trazos S y D del monograma. `zb` adelanta el segundo.
// Regla de simetría: si un trazo cierra sobre sí mismo, la separación entre sus puntas va arriba y al centro.
export const FIGURAS = {
  sd: {
    grosor: 8.5,
    a: 'M109 31H57C35 31 24 43 24 57s11 23 33 23h17c22 0 33 10 33 24s-11 25-33 25H22',
    b: 'M142 134V40q0-9 9-9h10c33 0 55 20 55 49s-22 49-55 49h-15',
    plano: 'M142 137.5V40q0-9 9-9h10c33 0 55 20 55 49s-22 49-55 49h-27.5',   // sin volumen, la esquina de abajo se cierra aquí
  },
  presencia: {
    grosor: 5.6,
    a: 'M60 79V128q0 8 8 8H116q6 0 6-6V104q0-6 6-6h20q6 0 6 6V130q0 6 6 6h12q8 0 8-8V79',
    b: 'M127 24H180q6 0 8 6L198 57q2 5 2 8a17 15 0 0 1-34 0a4 4 0 0 0-8 0a17 15 0 0 1-34 0a4 4 0 0 0-8 0a17 15 0 0 1-34 0a4 4 0 0 0-8 0a17 15 0 0 1-34 0q0-3 2-8L52 30q2-6 8-6H113',
    zb: 12,
  },
  conversion: {
    grosor: 5.6,
    a: 'M50 62H182q8 0 8-8V42q0-14-14-14H64q-14 0-14 14V122q0 14 14 14H176q14 0 14-14V60',
    b: 'M92 98L107 113q5 5 10 0L150 80',
    zb: 12,
  },
  sistema: {
    grosor: 5.6,
    a: 'M63.3 99.4L82.2 82.3q2.7 -2.7 6.3 -2.7H130.8q12.6 0 12.6 -12.6V31q0 -12.6 -12.6 -12.6H48q-12.6 0 -12.6 12.6V67q0 12.6 12.6 12.6h3.6q6.3 0 6.3 6.3v1.8',
    b: 'M182.1 133.6L163.2 116.5q-2.7 -2.7 -6.3 -2.7H118.2q-10.8 0 -10.8 -10.8V72.4q0 -10.8 10.8 -10.8h75.6q10.8 0 10.8 10.8V103q0 10.8 -10.8 10.8h0q-6.3 0 -6.3 6.3v1.8',
    zb: 16,
  },
  canal: {
    grosor: 5.6,
    a: 'M126 28H58q-18 0-18 18V114q0 18 18 18H182q18 0 18-18V46q0-18-18-18H140',
    b: 'M103 74V56q0-7 6-3.500L145 76q6 4 0 8L109 106.500q-6 3.500-6-3.500V88',
    zb: 12,
  },
  carta: {
    grosor: 5.6,
    a: 'M113 28H54q-14 0-14 14V118q0 14 14 14H186q14 0 14-14V42q0-14-14-14H127',
    b: 'M62 52L112 90q8 6 16 0L178 52',
    zb: 12,
  },
  listo: {
    grosor: 5.6,
    a: 'M127 20A60 60 0 1 1 113 20',
    b: 'M94 82L111 99q5 5 10 0L150 66',
    zb: 12,
  },
};
