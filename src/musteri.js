import { kategoriler, ONIZLEME } from './config.js'
import { menuYolu, istekGonder } from './api.js'
import { kurGetir } from './doviz.js'
import { veriOku, veriKaydet } from './depolama.js'
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar, sepetToplami } from './sepet.js'
import { filtreleriCiz, menuyuCiz, sepetiCiz } from './ekran.js'
import { siparisAkisiniBaslat } from './siparis.js'

const bul = id => document.getElementById(id)
const secimler = {kategori:'', ara:'', stokta:false, vejetaryen:false, sirala:''}
const anahtar = 'odev2-velmora-sepet'
let menu, kur, sepet = []
let istekSuruyor = false

function sepetiYenile() {
  sepetiCiz(sepet, menu, sepetToplami(sepet, menu), degistir, istekSuruyor)
  bul('siparis-gonder').disabled = ONIZLEME || istekSuruyor || !sepet.length
  veriKaydet(anahtar, sepet)
  document.dispatchEvent(new Event('sepetGuncellendi'))
}

function degistir(islem, id) {
  if (istekSuruyor || !menu) return
  const islemler = {ekle:sepeteEkle, '+':adetArtir, '−':adetAzalt, 'Çıkar':urunuCikar}
  const yeni = islem === 'bosalt' ? [] : islemler[islem](sepet, id)
  bul('uyari').textContent = yeni === sepet ? 'Bir üründen en fazla 10 adet ekleyebilirsiniz.' : ''
  sepet = yeni
  sepetiYenile()
}

async function listele() {
  const yol = menuYolu(secimler)
  const dugmeler = document.querySelectorAll('.filtreler button, .filtreler input')
  for (const d of dugmeler) d.disabled = true
  bul('yol').textContent = (ONIZLEME ? 'Kayıtlı menü · ' : 'İstek: ') + yol
  bul('ozet').textContent = 'Yükleniyor...'
  bul('urunler').replaceChildren()
  try {
    if (!menu) {
      const sonuc = await Promise.all([istekGonder('/api/urunler'), kurGetir()])
      menu = sonuc[0]
      kur = sonuc[1]
      bul('kur').textContent = kur ? 'Kur tarihi · ' + kur.tarih : 'Döviz kurları şu an alınamıyor.'
      const kayit = veriOku(anahtar, [])
      if (Array.isArray(kayit)) {
        sepet = kayit.filter(s => s && menu.find(u => u.id === s.urunId && u.stokta)
          && Number.isInteger(s.adet) && s.adet >= 1 && s.adet <= 10)
      }
      sepetiYenile()
    }
    const urunler = yol === '/api/urunler' ? menu : await istekGonder(yol)
    menuyuCiz(urunler, id => degistir('ekle', id), kur)
  } catch (hata) {
    bul('ozet').textContent = hata.durumKodu ? hata.message : 'Sunucuya ulaşılamıyor. Biraz sonra tekrar deneyin.'
  } finally {
    for (const d of dugmeler) d.disabled = false
  }
}

function secili(dugme, durum) {
  dugme.classList.toggle('secili', durum)
  dugme.setAttribute('aria-pressed', String(durum))
}

export function menuBaslat() {
  bul('ara-form').hidden = ONIZLEME
  siparisAkisiniBaslat(
    () => sepet,
    durum => {
      istekSuruyor = durum
      sepetiYenile()
    },
    () => {
      sepet = []
      sepetiYenile()
    }
  )
  bul('bosalt').disabled = true
  filtreleriCiz({tumu:'Tümü', ...kategoriler}, 'tumu', kod => {
    secimler.kategori = kod === 'tumu' ? '' : kod
    for (const d of document.querySelectorAll('.kategoriler button')) secili(d, d.dataset.kategori === kod)
    listele()
  })
  for (const ad of ['vejetaryen','stokta']) {
    bul(ad).onclick = () => {
      secimler[ad] = !secimler[ad]
      secili(bul(ad), secimler[ad])
      listele()
    }
  }
  for (const yon of ['artan','azalan']) {
    bul(yon).onclick = () => {
      const deger = 'fiyat-' + yon
      secimler.sirala = secimler.sirala === deger ? '' : deger
      for (const ad of ['artan','azalan']) secili(bul(ad), secimler.sirala === 'fiyat-' + ad)
      listele()
    }
  }
  bul('ara-form').onsubmit = olay => {
    olay.preventDefault()
    secimler.ara = bul('arama').value.trim()
    listele()
  }
  bul('bosalt').onclick = () => degistir('bosalt')
  listele()
}

export function menuYenile() {
  if (istekSuruyor) return
  menu = null
  listele()
}
