import "./ortak.js";
import { veriKaydet, veriOku } from "./depolama.js";




// HTML elemanlarini secme

const form = document.getElementById("rezervasyon-formu");

const adSoyad = document.getElementById("ad-soyad");

const eposta = document.getElementById("eposta");

const tarih = document.getElementById("tarih");

const kisiSayisi = document.getElementById("kisi-sayisi");

const rezervasyonNotu = document.getElementById("rezervasyon-notu");

const onay = document.getElementById("onay");

const hataListesi = document.getElementById("hata-listesi");

const basariMesaji = document.getElementById("basari-mesaji");

const karakterSayaci = document.getElementById("karakter-sayaci");

const talepListesi = document.getElementById("talep-listesi");


// Kayitli rezervasyonlari okuma

let talepler = veriOku("odev2-velmora-talepler", []);


// Bugunun tarihini hesaplama

function bugununTarihi() {

    const bugun = new Date();

    const yil = bugun.getFullYear();

    const ay = String(bugun.getMonth() + 1).padStart(2, "0");

    const gun = String(bugun.getDate()).padStart(2, "0");

    return `${yil}-${ay}-${gun}`;

}


// Karakter sayaci

function karakterSayisiniGuncelle() {

    const uzunluk = rezervasyonNotu.value.length;

    karakterSayaci.textContent = `${uzunluk} / 200`;

    if (uzunluk > 200) {

        karakterSayaci.classList.add("hatali");

    } else {

        karakterSayaci.classList.remove("hatali");

    }

}

rezervasyonNotu.addEventListener("input", karakterSayisiniGuncelle);


// Hata mesaji olusturma

function hataGoster(alan, mesaj) {

    const hata = document.createElement("li");

    hata.textContent = mesaj;

    hataListesi.append(hata);

    alan.classList.add("hatali");

}


// Eski hatalari temizleme

function hatalariTemizle() {

    hataListesi.textContent = "";

    basariMesaji.textContent = "";

    adSoyad.classList.remove("hatali");

    eposta.classList.remove("hatali");

    tarih.classList.remove("hatali");

    kisiSayisi.classList.remove("hatali");

    rezervasyonNotu.classList.remove("hatali");

    onay.classList.remove("hatali");

}


// Rezervasyonlari ekrana yazdirma

function talepleriGoster() {

    talepListesi.textContent = "";

    if (talepler.length === 0) {

        const bosMesaj = document.createElement("p");

        bosMesaj.textContent =
            "Henüz bir rezervasyon talebiniz bulunmuyor.";

        talepListesi.append(bosMesaj);

        return;

    }


    // En son 5 rezervasyonu gosterme

    for (let i = 0; i < talepler.length && i < 5; i++) {

        const talep = talepler[i];

        const kart = document.createElement("article");

        kart.classList.add("talep-karti");


        // Ad soyad

        const isim = document.createElement("h3");

        isim.textContent = talep.adSoyad;


        // Rezervasyon tarihi

        const tarihBilgisi = document.createElement("p");

        tarihBilgisi.textContent =
            `Rezervasyon Tarihi: ${talep.tarih}`;


        // Kisi sayisi

        const kisiBilgisi = document.createElement("p");

        kisiBilgisi.textContent =
            `Kişi Sayısı: ${talep.kisiSayisi}`;


        kart.append(isim, tarihBilgisi, kisiBilgisi);


        // Ozel not varsa gosterme

        if (talep.not !== "") {

            const notBilgisi = document.createElement("p");

            notBilgisi.textContent =
                `Özel Not: ${talep.not}`;

            kart.append(notBilgisi);

        }


        // Iptal butonu olusturma

        const iptalButonu = document.createElement("button");

        iptalButonu.textContent = "İptal Et";

        iptalButonu.type = "button";

        iptalButonu.classList.add("iptal-butonu");


        iptalButonu.addEventListener("click", function () {

            talepIptalEt(talep.id);

        });


        kart.append(iptalButonu);

        talepListesi.append(kart);

    }

}


// Rezervasyon iptal etme

function talepIptalEt(id) {

    talepler = talepler.filter(function (talep) {

        return talep.id !== id;

    });

    veriKaydet("odev2-velmora-talepler", talepler);

    talepleriGoster();

    basariMesaji.textContent =
        "Rezervasyon talebiniz iptal edildi.";

}


// Form gonderme islemi

form.addEventListener("submit", function (event) {

    event.preventDefault();

    hatalariTemizle();


    // Form bilgilerini okuma

    const ad = adSoyad.value.trim();

    const mail = eposta.value.trim();

    const secilenTarih = tarih.value.trim();

    const kisi = Number(kisiSayisi.value.trim());

    const not = rezervasyonNotu.value.trim();


    // Ad soyad kontrolu

    if (ad.length < 5 || !ad.includes(" ")) {

        hataGoster(
            adSoyad,
            "Ad ve soyad en az 5 karakter olmalıdır. Adınızı ve soyadınızı birlikte yazınız."
        );

    }


    // E-posta kontrolu

    if (!mail.includes("@") || !mail.includes(".")) {

        hataGoster(
            eposta,
            "Geçerli bir e-posta adresi giriniz."
        );

    }


    // Tarih kontrolu

    if (secilenTarih === "" || secilenTarih < bugununTarihi()) {

        hataGoster(
            tarih,
            "Bugünden önceki bir tarihi seçemezsiniz. Geçerli bir tarih giriniz."
        );

    }


    // Kisi sayisi kontrolu

    if (kisi < 1 || kisi > 12 || !Number.isInteger(kisi)) {

        hataGoster(
            kisiSayisi,
            "Kişi sayısı 1 ile 12 arasında bir tam sayı olmalıdır."
        );

    }


    // Not kontrolu

    if (rezervasyonNotu.value.length > 200) {

        hataGoster(
            rezervasyonNotu,
            "Rezervasyon notu 200 karakterden fazla olamaz."
        );

    }


    // Onay kutusu kontrolu

    if (!onay.checked) {

        hataGoster(
            onay,
            "Kişisel verilerin kullanımını onaylamalısınız."
        );

    }


    // Hata varsa islemi durdur

    if (hataListesi.children.length > 0) {

        return;

    }


    // Yeni rezervasyon nesnesi

    const yeniTalep = {

        id: Date.now(),

        adSoyad: ad,

        eposta: mail,

        tarih: secilenTarih,

        kisiSayisi: kisi,

        not: not

    };


    // Yeni rezervasyonu listenin basina ekleme

    talepler = [yeniTalep, ...talepler];


    // Rezervasyonlari kaydetme

    veriKaydet("odev2-velmora-talepler", talepler);


    // Listeyi yenileme

    talepleriGoster();


    // Basari mesaji

    basariMesaji.textContent =
        `Sayın ${ad}, ${secilenTarih} tarihi için ${kisi} kişilik masa talebiniz alındı.`;


    // Formu temizleme

    form.reset();

    karakterSayisiniGuncelle();

});


// Sayfa acildiginda kayitlari gosterme

talepleriGoster();

