import { kategoriler } from './config.js'

export const bul = secici => document.querySelector(secici)

function etiket(tur, yazi) {
  const eleman = document.createElement(tur)
  eleman.textContent = yazi
  return eleman
}

function para(tutar) {
  return tutar.toFixed(2).replace('.', ',')
}

export function menuCiz(urunler, kur) {
  const liste = bul('#liste')
  liste.replaceChildren()
  if (!urunler.length) liste.textContent = 'Aradığınız özelliklerde ürün bulunamadı.'
  for (const u of urunler) {
    const kart = document.createElement('article')
    kart.classList.toggle('tukendi', !u.stokta)
    const bilgi = u.stokta ? kategoriler[u.kategori] : 'Tükendi · ' + kategoriler[u.kategori]
    kart.append(etiket('small', bilgi), etiket('h3', u.ad), etiket('p', u.aciklama))
    const fiyat = etiket('strong', u.fiyat + ' TL')
    if (kur) fiyat.append(etiket('span', ' · ≈ ' + para(u.fiyat*kur.eur) + ' € · ≈ ' + para(u.fiyat*kur.usd) + ' $'))
    kart.append(fiyat, etiket('em', u.vejetaryen ? 'Vejetaryen' : 'Et içerir'))
    liste.append(kart)
  }
}
