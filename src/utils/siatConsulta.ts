/** Tamaño de la previsualización en el SIAT: 1 = rollo, 2 = media hoja. */
type TamanoSiat = 1 | 2;

interface SiatConsultaParams {
  nit: string | null | undefined;
  cuf: string | null | undefined;
  numero: number | null | undefined;
  fechaEmision: Date | string | null | undefined;
  /** Si se omite, el SIAT usa rollo. */
  tamano?: TamanoSiat;
}

/** Fecha en hora boliviana como yyyyMMdd; vacío si no es válida. */
function fechaCompactaBolivia(fecha: Date | string | null | undefined): string {
  if (!fecha) return '';
  const d = new Date(fecha);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('es-BO', {
    timeZone: 'America/La_Paz',
    day: '2-digit', month: '2-digit', year: 'numeric',
  }).format(d).split('/').reverse().join('');
}

/**
 * URL pública del SIAT para ver y descargar una factura o nota de ajuste.
 * Es la misma que codifica el QR impreso (ver FacturaQrUrlBuilder.cs en el
 * backend). Null si faltan datos para identificar el documento.
 */
export function buildSiatConsultaUrl({ nit, cuf, numero, fechaEmision, tamano }: SiatConsultaParams): string | null {
  if (!nit || !cuf || !numero) return null;
  const url = `https://siat.impuestos.gob.bo/consulta/QR?nit=${nit}&cuf=${encodeURIComponent(cuf)}&numero=${numero}&fecha=${fechaCompactaBolivia(fechaEmision)}`;
  return tamano ? `${url}&t=${tamano}` : url;
}
