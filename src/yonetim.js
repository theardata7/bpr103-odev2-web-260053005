import { kategoriler, ONIZLEME } from './config.js'
import { istekGonder, degisiklik } from './api.js'
import { hataListesi } from './ekran.js'

const bul = id => document.getElementById(id)
const durumlar = { '':'Tümü', hazirlaniyor:'Hazırlanıyor', hazir:'Hazır', 'teslim-edildi':'Teslim edildi' }
const form = bul('kayit')
const alan = form.elements
let duzenlenen = null, filtre = '', sira = 0, tur = 0

function oge(tur, yazi = '') {
  const e = document.createElement(tur)
  e.textContent = yazi
  return e
}

function buton(yazi, islem, sil = false) {
  const b = oge('button', yazi)
  b.onclick = islem
  if (sil) b.className = 'sil'
  return b
}

function duzenle(u) {
  duzenlenen = u.id
  for (const ad of ['ad','kategori','fiyat','aciklama']) alan[ad].value = u[ad]
  for (const ad of ['stokta','vejetaryen']) alan[ad].checked = u[ad]
  bul('baslik').textContent = 'Ürünü düzenle'
  bul('kaydet').textContent = 'Güncelle'
  bul('mesaj').replaceChildren()
  alan.ad.focus()
}

async function urunIsle(id, veri) {
  const mesaj = bul('mesaj')
  mesaj.textContent = 'Kaydediliyor...'
  bul('kaydet').disabled = true
  form.inert = bul('liste').inert = true
  try {
    await degisiklik('/api/urunler' + (id ? '/'+id : ''), !veri ? 'DELETE' : id ? 'PUT' : 'POST', veri)
    if (veri || id === duzenlenen) form.reset()
    mesaj.textContent = !veri ? 'Ürün silindi.' : id ? 'Ürün güncellendi.' : 'Ürün eklendi.'
    await urunler()
  } catch (hata) { hataListesi(mesaj,hata) }
  finally { bul('kaydet').disabled = false; form.inert = bul('liste').inert = false }
}

function satir(u) {
  const satir = oge('article')
  const bilgi = oge('div')
  bilgi.append(oge('strong',u.ad),oge('small',kategoriler[u.kategori]+' · '+u.fiyat+' TL · '+(u.stokta?'Stokta':'Tükendi')))
  satir.append(bilgi,buton('Düzenle',()=>duzenle(u)),buton('Sil',()=>{
    if (confirm(u.ad+' silinsin mi?')) urunIsle(u.id)
  },true))
  satir.lastChild.disabled = ONIZLEME
  return satir
}

async function urunler() {
  const no = ++tur
  const liste = bul('liste'), kart = bul('sayilar')
  liste.textContent = kart.textContent = 'Yükleniyor...'
  bul('dagilim').replaceChildren()
  try {
    const [urunler, veri] = await Promise.all([istekGonder('/api/urunler'),
      ONIZLEME ? null : istekGonder('/api/urunler/istatistik')])
    if (no !== tur) return
    liste.replaceChildren(...urunler.map(satir))
    if (!urunler.length) liste.textContent = 'Henüz ürün yok.'
    kart.replaceChildren()
    if (!veri) {
      kart.textContent = urunler.length+' kayıtlı ürün. İstatistikler canlı API bağlantısı bekliyor.'
      return
    }
    for (const [ad,deger] of [['Ürün sayısı',veri.urunSayisi],['Ortalama fiyat',veri.ortalamaFiyat+' TL'],['Tükenen ürün',veri.stoktaOlmayan]]) {
      const kutu = oge('article',ad)
      kutu.append(oge('strong',deger))
      kart.append(kutu)
    }
    for (const [kod, ad] of Object.entries(kategoriler))
      bul('dagilim').append(oge('p',ad+' · '+veri.kategoriler[kod]))
  } catch (hata) {
    if (no === tur) { kart.replaceChildren(); hataListesi(liste,hata) }
  }
}

async function ilerlet(id,durum) {
  if (!durum && !confirm('Sipariş #'+id+' iptal edilsin mi?')) return
  bul('siparisler').inert = true
  for (const b of bul('siparisler').querySelectorAll('button')) b.disabled = true
  bul('islem').textContent = 'İşleniyor...'
  try {
    await degisiklik('/api/siparisler/'+id,durum?'PUT':'DELETE',durum && {durum})
    bul('islem').textContent = durum ? 'Sipariş güncellendi.' : 'Sipariş iptal edildi.'
    await siparisler()
  } catch (hata) { hataListesi(bul('islem'),hata) }
  finally { bul('siparisler').inert = false; for (const b of bul('siparisler').querySelectorAll('button')) b.disabled = false }
}

function siparisKarti(s) {
  const k = oge('article')
  k.append(oge('h3','#'+s.id+' · Masa '+s.masaNo),
    oge('small',new Date(s.olusturmaTarihi).toLocaleString('tr-TR')),
    oge('p',s.kalemler.map(x=>x.adet+' × '+x.ad).join(', ')),
    oge('p',s.toplam+' TL · '+durumlar[s.durum]))
  if (s.durum === 'hazirlaniyor') k.append(buton('Hazır',()=>ilerlet(s.id,'hazir')),buton('İptal et',()=>ilerlet(s.id),true))
  if (s.durum === 'hazir') k.append(buton('Teslim edildi',()=>ilerlet(s.id,'teslim-edildi')))
  return k
}

async function siparisler() {
  const no = ++sira
  for (const b of bul('durumlar').children) b.disabled = true
  const liste = bul('siparisler')
  if (ONIZLEME) { liste.textContent = 'Siparişlere erişmek için canlı API gerekiyor.'; return }
  liste.textContent = 'Yükleniyor...'
  try {
    const yol = '/api/siparisler' + (filtre ? '?'+new URLSearchParams({durum:filtre}) : '')
    const sonuc = await istekGonder(yol)
    if (no !== sira) return
    liste.replaceChildren(...sonuc.map(siparisKarti))
    if (!sonuc.length) liste.textContent = 'Bu seçimde sipariş yok.'
  } catch (hata) { if (no === sira) hataListesi(liste,hata) }
  finally { if (no === sira) for (const b of bul('durumlar').children) b.disabled = false }
}

export function yonetimBaslat() {
  for (const [kod,ad] of Object.entries(kategoriler)) alan.kategori.add(new Option(ad,kod))
  form.onreset = () => {
    duzenlenen = null
    bul('kaydet').textContent = 'Ekle'
    bul('baslik').textContent = 'Yeni ürün'
    bul('mesaj').replaceChildren()
  }
  form.onsubmit = e => {
    e.preventDefault()
    if (!ONIZLEME) urunIsle(duzenlenen, {ad:alan.ad.value.trim(),kategori:alan.kategori.value,
      fiyat:Number(alan.fiyat.value),aciklama:alan.aciklama.value.trim(),
      vejetaryen:alan.vejetaryen.checked,stokta:alan.stokta.checked})
  }
  for (const [kod,ad] of Object.entries(durumlar)) {
    const b = buton(ad,()=>{
      filtre = kod
      for (const d of bul('durumlar').children) d.classList.toggle('secili',d === b)
      siparisler()
    })
    b.classList.toggle('secili',kod === '')
    bul('durumlar').append(b)
  }
  bul('durumlar').append(buton('Yenile',()=>{urunler();siparisler()}))
  if (ONIZLEME) {
    bul('bilgi').textContent = 'Salt okunur önizleme. Ürün kaydetmek ve siparişleri yönetmek için canlı API gerekiyor.'
    bul('kaydet').disabled = true
  }
  return () => { urunler(); siparisler() }
}
