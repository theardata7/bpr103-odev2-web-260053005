import { kategoriler } from './config.js'
import { menuYolu, istekGonder } from './api.js'
import { kurGetir } from './doviz.js'
import { bul, menuCiz } from './ekran.js'

const secimler = { kategori:'', ara:'', stokta:false, vejetaryen:false, sirala:'' }
let kur

async function yenile() {
  const yol = menuYolu(secimler)
  bul('#yol').textContent = 'İstek: ' + yol
  bul('#liste').textContent = 'Yükleniyor...'
  const alanlar = document.querySelectorAll('#menu button, #menu input')
  for (const alan of alanlar) alan.disabled = true
  try {
    const [urunler, kurlar] = await Promise.all([
      istekGonder(yol), kur === undefined ? kurGetir() : kur
    ])
    kur = kurlar
    bul('#kur').textContent = kur ? 'Kur tarihi · ' + kur.tarih : 'Döviz kurları şu an alınamıyor.'
    menuCiz(urunler, kur)
  } catch (hata) {
    bul('#liste').textContent = hata.durumKodu ? hata.message : 'Sunucuya ulaşılamıyor. Biraz sonra tekrar deneyin.'
  } finally {
    for (const alan of alanlar) alan.disabled = false
  }
}

function secimiGoster(grup, deger) {
  for (const dugme of grup.querySelectorAll('button')) {
    dugme.classList.toggle('secili', dugme.value === deger)
    dugme.setAttribute('aria-pressed', String(dugme.value === deger))
  }
}

export function menuBaslat() {
  const grup = bul('#kategoriler')
  for (const [kod, ad] of Object.entries({'':'Tümü', ...kategoriler})) {
    const dugme = document.createElement('button')
    dugme.value = kod
    dugme.textContent = ad
    dugme.addEventListener('click', () => {
      secimler.kategori = kod
      secimiGoster(grup, kod)
      yenile()
    })
    grup.append(dugme)
  }
  secimiGoster(grup, '')
  bul('#arama').addEventListener('submit', olay => {
    olay.preventDefault()
    secimler.ara = bul('#ara').value.trim()
    yenile()
  })
  for (const kutu of document.querySelectorAll('#secimler input')) {
    kutu.addEventListener('change', () => {
      secimler[kutu.id] = kutu.checked
      yenile()
    })
  }
  for (const dugme of document.querySelectorAll('#secimler button')) {
    dugme.addEventListener('click', () => {
      secimler.sirala = secimler.sirala === dugme.value ? '' : dugme.value
      secimiGoster(bul('#secimler'), secimler.sirala)
      yenile()
    })
  }
  yenile()
}
