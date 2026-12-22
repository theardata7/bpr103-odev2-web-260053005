import './ortak.js'
import './style.css'
import { menuBaslat, menuYenile } from './musteri.js'
import { yonetimBaslat } from './yonetim.js'
import { veriOku, veriKaydet } from './depolama.js'

const anahtar = 'odev2-velmora-sekme'
const bul = id => document.getElementById(id)
const yenile = yonetimBaslat()
let basladi = false
function sec(yonetim) {
  bul('yonetim').hidden = !yonetim
  bul('musteri').hidden = yonetim
  for (const id of ['ekip','misafir']) {
    const aktif = (id === 'ekip') === yonetim
    bul(id).classList.toggle('secili', aktif)
    bul(id).setAttribute('aria-pressed', String(aktif))
  }
  veriKaydet(anahtar, yonetim ? 'yonetim' : 'musteri')
  if (yonetim) yenile()
  else if (basladi) menuYenile()
  else { menuBaslat(); basladi = true }
}
bul('misafir').onclick = () => sec(false)
bul('ekip').onclick = () => sec(true)
document.querySelector('a[href="#sepet-paneli"]').onclick = () => {
  if (bul('musteri').hidden) sec(false)
}
sec(veriOku(anahtar,'musteri') === 'yonetim')
