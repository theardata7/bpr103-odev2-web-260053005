import { API, ONIZLEME } from './config.js'

export async function istekGonder(yol, ayarlar = {}) {
  if (ONIZLEME) {
    const { default: veri } = await import('./onizleme.json')
    return veri.yollar[yol].map(id => veri.urunler[id])
  }
  const cevap = await fetch(API + yol, ayarlar)
  if (cevap.status === 204) return null
  const veri = await cevap.json()
  if (!cevap.ok) {
    const hata = new Error(veri.hata)
    hata.durumKodu = cevap.status
    hata.ayrintilar = veri.ayrintilar || []
    throw hata
  }
  return veri
}

export function menuYolu(secimler) {
  const sorgu = new URLSearchParams()
  for (const [ad, deger] of Object.entries(secimler)) {
    if (deger) sorgu.append(ad, deger)
  }
  return '/api/urunler' + (sorgu.size ? '?' + sorgu : '')
}
