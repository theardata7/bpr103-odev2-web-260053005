import confetti from 'canvas-confetti'
import { ONIZLEME } from './config.js'
import { siparisGonder, siparisSorgula } from './api.js'
import { veriOku, veriKaydet } from './depolama.js'
import { siparisiCiz, hataListesi } from './ekran.js'

const bul = id => document.getElementById(id)
const siparisAnahtari = 'odev2-velmora-sonSiparis'

export function siparisAkisiniBaslat(sepetiAl, kilitle, bosalt) {
  const gonder = bul('siparis-gonder')
  const sorgula = bul('takip-dugme')
  const onay = bul('siparis-sonuc')
  const takip = bul('takip-sonuc')
  bul('takip-no').value = veriOku(siparisAnahtari, '')
  if (ONIZLEME) {
    onay.textContent = 'Menü önizlemesi: sipariş ve takip için canlı API bağlantısı gerekiyor.'
    sorgula.disabled = true
  }

  bul('siparis-form').onsubmit = async olay => {
    olay.preventDefault()
    if (gonder.disabled || ONIZLEME) return
    const masaNo = Number(bul('masa-no').value)
    const kalemler = sepetiAl().map(k => ({urunId: Number(k.urunId), adet: Number(k.adet)}))
    kilitle(true)
    bul('masa-no').disabled = true
    onay.textContent = 'Yükleniyor...'
    try {
      const siparis = await siparisGonder(masaNo, kalemler)
      siparisiCiz(onay, siparis)
      siparisiCiz(takip, siparis)
      bul('takip-no').value = siparis.id
      veriKaydet(siparisAnahtari, siparis.id)
      bosalt()
      confetti({particleCount: 75, spread: 65, disableForReducedMotion: true})
    } catch (hata) {
      hataListesi(onay, hata)
    } finally {
      bul('masa-no').disabled = false
      kilitle(false)
    }
  }

  bul('takip-form').onsubmit = async olay => {
    olay.preventDefault()
    if (sorgula.disabled || ONIZLEME) return
    sorgula.disabled = true
    bul('takip-no').disabled = true
    takip.textContent = 'Yükleniyor...'
    try {
      const siparis = await siparisSorgula(bul('takip-no').value)
      siparisiCiz(takip, siparis)
    } catch (hata) {
      hataListesi(takip, hata)
    } finally {
      sorgula.disabled = false
      bul('takip-no').disabled = false
    }
  }
}
