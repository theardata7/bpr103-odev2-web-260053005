// Tarayiciya veri kaydetme

export function veriKaydet(anahtar, veri) {

    localStorage.setItem(anahtar, JSON.stringify(veri));

}


// Tarayicidan veri okuma

export function veriOku(anahtar, varsayilanDeger) {

    const kayit = localStorage.getItem(anahtar);

    if (kayit === null) {

        return varsayilanDeger;

    }
    try {
        return JSON.parse(kayit);
    } catch (hata) {
        // Eski sürümde kategori düz metin olarak saklanıyordu.
        if (anahtar === "odev2-velmora-kategori") return kayit;
        console.warn("Kayıt okunamadı", anahtar, hata.message);
        return varsayilanDeger;
    }

}

