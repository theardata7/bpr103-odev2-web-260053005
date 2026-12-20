import { kategoriler, GORSELLER } from './config.js'
function oge(tur, metin, sinif) {
    const eleman = document.createElement(tur);
    eleman.textContent = metin;
    if (sinif) eleman.classList.add(sinif);
    return eleman;
}

function fiyat(tutar) {
    return tutar.toLocaleString("tr-TR") + " TL";
}

export function kartOlustur(urun, ekle, kur) {
    const kart = oge("article", "", "urun-karti");
    const resim = document.createElement("img");
    resim.alt = urun.ad;
    resim.loading = "lazy";
    resim.src = GORSELLER + 'menu/urun-' + String(urun.id).padStart(3, '0') + '.webp'
    resim.addEventListener('error', () => { resim.src = GORSELLER + 'velmora.png' }, {once:true})
    kart.classList.toggle('tukendi', !urun.stokta)
    kart.append(resim, oge("h3", urun.ad), oge("p", urun.aciklama));
    kart.append(oge('small', kategoriler[urun.kategori]))
    if (!urun.stokta) kart.append(oge('span', 'Tükendi', 'yeni'))
    else if ([3,18,27].includes(urun.id)) kart.append(oge("span", "Yeni", "yeni"));
    if (urun.vejetaryen) kart.append(oge("small", "Vejetaryen", "etiket"));
    const tutar = oge("strong", fiyat(urun.fiyat))
    const cevir = oran => (urun.fiyat * oran).toFixed(2).replace('.', ',')
    if (kur) tutar.append(oge('small', '≈ ' + cevir(kur.eur) + ' € · ≈ ' + cevir(kur.usd) + ' $'))
    kart.append(tutar)
    if (ekle) {
        const buton = oge("button", "Sepete ekle");
        buton.disabled = !urun.stokta;
        buton.dataset.id = urun.id;
        buton.addEventListener("click", () => ekle(Number(buton.dataset.id)));
        kart.append(buton);
    }
    return kart;
}

export function filtreleriCiz(adlar, secilen, sec) {
    const alan = document.querySelector(".kategoriler");
    for (const anahtar in adlar) {
        const buton = oge("button", adlar[anahtar]);
        buton.dataset.kategori = anahtar;
        if (anahtar === secilen) buton.classList.add("secili");
        buton.setAttribute("aria-pressed", String(anahtar === secilen));
        buton.addEventListener("click", () => sec(anahtar));
        alan.append(buton);
    }
}

export function menuyuCiz(liste, ekle, kur) {
    const alan = document.getElementById("urunler");
    alan.textContent = "";
    let enUcuz = liste[0];
    for (const urun of liste) {
        if (urun.fiyat < enUcuz.fiyat) enUcuz = urun;
        alan.append(kartOlustur(urun, ekle, kur));
    }
    let metin = liste.length + " ürün gösteriliyor";
    if (enUcuz) metin += " · En uygun: " + enUcuz.ad + " (" + fiyat(enUcuz.fiyat) + ")";
    else alan.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
    document.getElementById("ozet").textContent = metin;
}

export function sepetiCiz(sepet, menu, toplam, degistir) {
    const alan = document.getElementById("satirlar");
    alan.textContent = sepet.length ? "" : "Sepetiniz boş.";
    for (const satir of sepet) {
        const urun = menu.find(u => u.id === satir.urunId);
        const kutu = oge("div", "", "satir");
        kutu.append(oge("strong", urun.ad), oge("p", fiyat(urun.fiyat * satir.adet)));
        for (const islem of ["−", "+", "Çıkar"]) {
            const buton = oge("button", islem);
            buton.setAttribute("aria-label", urun.ad + " " + islem);
            buton.addEventListener("click", () => degistir(islem, satir.urunId));
            kutu.append(buton);
            if (islem === "−") kutu.append(oge("span", satir.adet));
        }
        alan.append(kutu);
    }
    document.getElementById("toplam").textContent = toplam.adet + " ürün · " + fiyat(toplam.tutar);
    document.getElementById("sepet-adet").textContent = toplam.adet;
    document.getElementById("bosalt").disabled = toplam.adet === 0;
}

