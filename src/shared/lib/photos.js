// Helper para imágenes de marcador de posición (picsum.photos).
// Semilla estable => la misma foto siempre. Reemplaza por fotos reales cuando las tengas.
export function photo(seed, w, h, { grayscale = false, blur } = {}) {
  const params = []
  if (grayscale) params.push('grayscale')
  if (blur) params.push(`blur=${blur}`)
  const query = params.length ? `?${params.join('&')}` : ''
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}${query}`
}
