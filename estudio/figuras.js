// Los dos trazos de cada figura. Alimentan el 3D (trazo.js) y el dibujo plano de respaldo.
// `a` y `b` son los trazos S y D del monograma; `zb` adelanta el segundo;
// `cierra` une los extremos de `b` en el dibujo plano, donde no hay fundas que separen los cabos.
// Caja de 240 × 160, la misma del logotipo original.
export const FIGURAS = {
  sd: {
    grosor: 8.5,
    a: 'M109 31H57C35 31 24 43 24 57s11 23 33 23h17c22 0 33 10 33 24s-11 25-33 25H22',
    b: 'M142 134V40q0-9 9-9h10c33 0 55 20 55 49s-22 49-55 49h-15',
  },
  presencia: {
    grosor: 5.6,
    a: 'M60 79V128q0 8 8 8H116q6 0 6-6V104q0-6 6-6h20q6 0 6 6V130q0 6 6 6h12q8 0 8-8V79',
    b: 'M42 54L52 30q2-6 8-6H180q6 0 8 6L198 57q2 5 2 8a17 15 0 0 1-34 0a4 4 0 0 0-8 0a17 15 0 0 1-34 0a4 4 0 0 0-8 0a17 15 0 0 1-34 0a4 4 0 0 0-8 0a17 15 0 0 1-34 0v-4',
    zb: 12, cierra: true,
  },
  conversion: {
    grosor: 5.6,
    a: 'M59 60H182q8 0 8-8V42q0-14-14-14H64q-14 0-14 14V122q0 14 14 14H176q14 0 14-14V68',
    b: 'M92 98L107 113q5 5 10 0L150 80',
    zb: 12,
  },
  sistema: {
    grosor: 5.6,
    a: 'M57 114L78 95q3-3 7-3H132q14 0 14-14V38q0-14-14-14H40q-14 0-14 14V78q0 14 14 14h4q7 0 7 7v2',
    b: 'M189 152L168 133q-3-3-7-3H118q-12 0-12-12V84q0-12 12-12h84q12 0 12 12V118q0 12-12 12h0q-7 0-7 7v2',
    zb: 16,
  },
};
