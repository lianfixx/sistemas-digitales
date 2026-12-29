// Los dos trazos de cada figura, en una caja de 240 × 160. Alimentan el 3D y el dibujo plano.
// `a` y `b` son los trazos S y D del monograma. `zb` adelanta el segundo.
// Regla de simetría: si un trazo cierra sobre sí mismo, la separación entre sus puntas va arriba y al centro.
export const FIGURAS = {
  sd: {
    grosor: 8.5,
    a: 'M109 31H57C35 31 24 43 24 57s11 23 33 23h17c22 0 33 10 33 24s-11 25-33 25H22',
    b: 'M142 134V40q0-9 9-9h10c33 0 55 20 55 49s-22 49-55 49h-15',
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
    a: 'M57 114L78 95q3-3 7-3H132q14 0 14-14V38q0-14-14-14H40q-14 0-14 14V78q0 14 14 14h4q7 0 7 7v2',
    b: 'M189 152L168 133q-3-3-7-3H118q-12 0-12-12V84q0-12 12-12h84q12 0 12 12V118q0 12-12 12h0q-7 0-7 7v2',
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
