const yayinAdresi = 'https://bpr103-odev2-api-260053005.onrender.com'
export const API = import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? yayinAdresi : 'http://localhost:3000')
export const ONIZLEME = import.meta.env.PROD && !API
export const GORSELLER = 'https://theardata7.github.io/bpr103-odev1-260053005/img/'
export const kategoriler = {
  "sicak-icecekler": "Sıcak İçecekler",
  "soguk-icecekler": "Soğuk İçecekler",
  "kahvaltilar": "Kahvaltılar",
  "burger-sandvicler": "Burger ve Sandviçler",
  "pizza-makarnalar": "Pizza ve Makarnalar",
  "salata-atistirmaliklar": "Salata ve Atıştırmalıklar",
  "tatlilar": "Tatlılar",
  "biralar": "Biralar",
  "saraplar": "Şaraplar ve Şampanyalar",
  "kokteyller": "Kokteyller",
  "viskiler": "Viskiler",
  "rakilar": "Rakılar",
  "diger-alkoller": "Votka, Cin, Rom ve Tekila"
}
