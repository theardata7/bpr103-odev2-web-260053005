export async function kurGetir() {
  const sorgu = new URLSearchParams({base:'TRY', quotes:'EUR,USD'})
  try {
    const cevap = await fetch('https://api.frankfurter.dev/v2/rates?' + sorgu,
      {signal: AbortSignal.timeout(6000)})
    if (!cevap.ok) return null
    const veri = await cevap.json()
    const euro = veri.find(x => x.quote === 'EUR')
    const dolar = veri.find(x => x.quote === 'USD')
    if (!euro?.rate || !dolar?.rate) return null
    return {eur:euro.rate, usd:dolar.rate, tarih:euro.date}
  } catch {
    return null
  }
}
