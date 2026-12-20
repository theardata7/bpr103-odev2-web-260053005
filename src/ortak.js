import "./style.css";
console.log("BPR103 Ödev 2 | Arda Ataseven | 260053005");
import { veriKaydet, veriOku } from "./depolama.js";


// Tema butonunu secme

const temaButonu = document.getElementById("tema-butonu");


// Kayitli tema tercihini okuma

const kayitliTema = veriOku("odev2-velmora-tema", "acik");


// Tema uygulama fonksiyonu

function temaUygula(tema) {

    if (tema === "koyu") {

        document.body.classList.add("koyu");

        temaButonu.textContent = "Açık tema";

    } else {

        document.body.classList.remove("koyu");

        temaButonu.textContent = "Koyu tema";

    }

}


// Sayfa acildiginda kayitli temayi uygula

temaUygula(kayitliTema);


// Tema degistirme islemi

temaButonu.addEventListener("click", function () {

    if (document.body.classList.contains("koyu")) {

        temaUygula("acik");

        veriKaydet("odev2-velmora-tema", "acik");

    } else {

        temaUygula("koyu");

        veriKaydet("odev2-velmora-tema", "koyu");

    }

});
// Aktif sayfayi belirleme

const navBaglantilari = document.querySelectorAll(".site-header nav a");

const mevcutSayfa = window.location.pathname.split("/").pop() || "index.html";

navBaglantilari.forEach(function (baglanti) {

    if (baglanti.getAttribute("href") === mevcutSayfa) {

        baglanti.classList.add("aktif");

        baglanti.setAttribute("aria-current", "page");

    } else {

        baglanti.classList.remove("aktif");

        baglanti.removeAttribute("aria-current");

    }

});
// MOBIL NAVIGASYON

const sayfalarButonu = document.querySelector(".sayfalar-butonu");

const gezinme = document.getElementById("site-nav");


sayfalarButonu.addEventListener("click", function () {

    const acik = gezinme.classList.toggle("acik");

    sayfalarButonu.setAttribute("aria-expanded", String(acik));

});


// ORTAK SEPET SAYACI

const menuLinki = gezinme.querySelector('a[href="menu.html"]');


function sepetSayisiniGoster() {

    const kayitlar = veriOku("odev2-velmora-sepet", []);

    let adet = 0;

    for (const urun of Array.isArray(kayitlar) ? kayitlar : []) {

        adet += urun.adet;

    }

    menuLinki.textContent = `Menü (${adet})`;

}


// Sayfa acildiginda sepeti kontrol et

sepetSayisiniGoster();


// Sepet degistiginde sayaci guncelle

document.addEventListener("sepetGuncellendi", sepetSayisiniGoster);


// Tarayicida geri donuldugunde sayaci yenile

window.addEventListener("pageshow", sepetSayisiniGoster);

