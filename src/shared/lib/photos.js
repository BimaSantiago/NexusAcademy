// Imágenes temáticas royalty-free vía LoremFlickr (fotos de Flickr con licencia
// Creative Commons). Se filtran por palabras clave, así que muestran algo acorde
// al tema (aula, pizarrón, laboratorio, etc.). El parámetro `lock` fija la foto
// para que sea siempre la misma; si no se pasa, se deriva de las keywords.

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) {
    h = (h << 5) - h + str.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h) % 1000
}

export function photo(keywords, w, h, { grayscale = false, lock } = {}) {
  const base = grayscale ? 'https://loremflickr.com/g' : 'https://loremflickr.com'
  const n = lock ?? hash(keywords)
  return `${base}/${w}/${h}/${encodeURIComponent(keywords)}?lock=${n}`
}

// Retratos royalty-free para avatares (randomuser.me). `gender`: 'women' | 'men'.
export function avatar(gender, n) {
  return `https://randomuser.me/api/portraits/${gender}/${n}.jpg`
}
