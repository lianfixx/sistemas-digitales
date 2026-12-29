// Lo que cambia entre probar y publicar. Lo que esté vacío no aparece en la página
// y `npm run listo` lo marca como pendiente. Aquí no va ninguna llave.
export const CONFIG = {
  dominio: '',              // https://… cuando Emi compre el dominio
  whatsapp: '',             // 52 + 10 dígitos, sin espacios
  correo: '',               // hola@dominio, se crea con el dominio
  vendedor: 'Yohualli Emiliano García Milla',
  lugar: 'Ciudad de México',
  domicilio: '',            // calle, número, colonia, CP. Hace falta antes de cobrar en línea
  aparte: '',               // cuánto cuesta lo que se paga aparte. Hace falta antes de cobrar en línea, hay un borrador en docs/LANZAMIENTO.md
  canal: 'https://www.youtube.com/@emiliano_milla',
  version: 'sd-2026-12-29',
};
