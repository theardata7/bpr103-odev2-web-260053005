export function sepeteEkle(sepet, id) {
    const satir = sepet.find(s => s.urunId === id);
    if (satir) return adetArtir(sepet, id);
    return [...sepet, { urunId: id, adet: 1 }];
}

export function adetArtir(sepet, id) {
    const satir = sepet.find(s => s.urunId === id);
    if (satir && satir.adet >= 10) return sepet;
    return sepet.map(s => s.urunId === id ? { ...s, adet: s.adet + 1 } : s);
}

export function urunuCikar(sepet, id) {
    return sepet.filter(s => s.urunId !== id);
}

export function adetAzalt(sepet, id) {
    const satir = sepet.find(s => s.urunId === id);
    if (satir && satir.adet === 1) return urunuCikar(sepet, id);
    return sepet.map(s => s.urunId === id ? { ...s, adet: s.adet - 1 } : s);
}

export function sepetToplami(sepet, menu) {
    let adet = 0;
    let tutar = 0;
    for (const satir of sepet) {
        const urun = menu.find(u => u.id === satir.urunId);
        adet += satir.adet;
        tutar += satir.adet * urun.fiyat;
    }
    return { adet, tutar };
}

