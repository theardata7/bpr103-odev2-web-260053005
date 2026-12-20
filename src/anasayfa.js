import './ortak.js'
import { kartOlustur } from './ekran.js'
import { istekGonder } from './api.js'

const saat = Number(new Date().toLocaleString('tr-TR',{hour:'2-digit', timeZone:'Europe/Istanbul'}))
const acik = saat >= 9 && saat < 23
const durum = document.querySelector('#durum')
durum.textContent = acik ? 'Şu an açığız' : "Şu an kapalıyız · 09.00'da açılıyoruz"
durum.classList.add(acik ? 'rozet-acik' : 'rozet-kapali')

const oneri = document.querySelector('#oneri')
const degistir = document.querySelector('#degistir')
async function onerileriGetir() {
  degistir.disabled = true
  oneri.textContent = 'Yükleniyor...'
  try {
    const menu = await istekGonder('/api/urunler?stokta=true')
    if (!menu.length) {
      oneri.textContent = 'Şu anda öneri bulunmuyor.'
      return
    }
    let sira = Math.floor(Math.random() * menu.length)
    function oner() {
      oneri.replaceChildren(kartOlustur(menu[sira]))
      sira = (sira + 1) % menu.length
    }
    oner()
    degistir.disabled = menu.length < 2
    degistir.onclick = oner
    const yeniler = document.querySelector('#yeniler')
    for (const id of [3,18,27]) {
      const urun = menu.find(u => u.id === id)
      if (urun) yeniler.append(kartOlustur(urun))
    }
  } catch {
    oneri.textContent = 'Öneriler yüklenemedi.'
    degistir.disabled = false
    degistir.onclick = onerileriGetir
  }
}
onerileriGetir()
