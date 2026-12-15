/** Une la ruta base del sitio (p. ej. /portafolio/) con una ruta interna. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  if (!clean) return `${base}/`;
  // Archivos (pdf, png, svg...) sin barra final; páginas con barra final.
  const [p, hash] = clean.split('#');
  const isFile = /\.[a-z0-9]+$/i.test(p);
  const withSlash = p === '' || isFile || p.endsWith('/') ? p : `${p}/`;
  return `${base}/${withSlash}${hash ? `#${hash}` : ''}`;
}
