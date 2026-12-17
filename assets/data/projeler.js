/* =====================================================================
   SEE Mimarlık — PROJE VE ÇİZİM VERİ DOSYASI
   ---------------------------------------------------------------------
   Sitedeki tüm galeri (projeler.html) bu dosyadan beslenir.
   Yeni görsel eklemek için:
     1) Büyük görseli  assets/img/p/  klasörüne koyun (en uzun kenar ~1400px, .webp/.jpg)
     2) Küçük kopyasını assets/img/t/ klasörüne koyun (genişlik ~560px) — yoksa büyük görsel kullanılır
     3) Aşağıdaki listeye bir satır ekleyin.  Başka hiçbir dosyaya dokunmanız gerekmez.

   Alanlar:
     dosya    : görsel dosya adı (ör. "salon-modern.webp")
     baslik   : görselin kısa adı
     kategori : KATEGORILER listesindeki anahtarlardan biri
     tur      : "foto"  = proje görseli / fotoğraf
                "render"= 3B görselleştirme
                "plan"  = vaziyet / kat planı, yerleşim planı
                "cizim" = teknik çizim, kesit, görünüş, detay
                "saha"  = uygulama / şantiye
     w, h     : görselin piksel boyutu (sayfa kaymasını önler)
     kaynak   : görselin alındığı yer (rapor için)

   "render", "plan" ve "cizim" türündeki her kayıt otomatik olarak
   "Çizim · Render · Plan" paftasında da görünür. İlk plan/çizim
   eklendiğinde o sekme kendiliğinden açılır.
   ===================================================================== */

window.SEE_KATEGORILER = [
  { anahtar: "salon",    ad: "Salon & Yaşam" },
  { anahtar: "yatak",    ad: "Yatak & Çocuk Odası" },
  { anahtar: "giyinme",  ad: "Giyinme & Makyaj" },
  { anahtar: "mutfak",   ad: "Mutfak" },
  { anahtar: "banyo",    ad: "Banyo" },
  { anahtar: "mobilya",  ad: "Özel Mobilya & Detay" },
  { anahtar: "dis",      ad: "Dış Mimari & Peyzaj" },
  { anahtar: "uygulama", ad: "Uygulama" }
];

window.SEE_TURLER = {
  foto:   "Proje görseli",
  render: "3B görselleştirme",
  plan:   "Plan",
  cizim:  "Teknik çizim",
  saha:   "Uygulama / saha"
};

window.SEE_PROJELER = [
  { dosya: "klasik-salon.webp",          baslik: "Klasik çizgide çift yükseklikli salon", kategori: "salon",    tur: "render", w: 720,  h: 900,  kaynak: "Google İşletme Profili" },
  { dosya: "salon-modern.webp",          baslik: "Açık plan modern yaşam alanı",          kategori: "salon",    tur: "foto",   w: 720,  h: 1280, kaynak: "Google İşletme Profili" },
  { dosya: "giyinme-odasi-vitrin.webp",  baslik: "Vitrinli giyinme odası",                kategori: "giyinme",  tur: "render", w: 1080, h: 1350, kaynak: "Google İşletme Profili" },
  { dosya: "giyinme-odasi-cam.webp",     baslik: "Aydınlatmalı cam raflı giyinme odası",  kategori: "giyinme",  tur: "render", w: 640,  h: 640,  kaynak: "Instagram @see.mimarlik (p/Dg69CqNFjmI)" },
  { dosya: "giyinme-adasi.webp",         baslik: "Adalı giyinme odası",                   kategori: "giyinme",  tur: "foto",   w: 360,  h: 640,  kaynak: "Instagram @see.mimarlik (reel DXWW6R0AiWr)" },
  { dosya: "makyaj-nisi.webp",           baslik: "Kemerli ayna ve makyaj nişi",           kategori: "giyinme",  tur: "render", w: 512,  h: 640,  kaynak: "Instagram @see.mimarlik (p/DTQo3IbjAh6)" },
  { dosya: "makyaj-masasi.webp",         baslik: "Ahşap makyaj masası detayı",            kategori: "giyinme",  tur: "render", w: 640,  h: 640,  kaynak: "Instagram @see.mimarlik (p/DgnAp8siI-p)" },
  { dosya: "cocuk-odasi.webp",           baslik: "Kabartma duvarlı çocuk odası",          kategori: "yatak",    tur: "render", w: 1080, h: 1350, kaynak: "Google İşletme Profili" },
  { dosya: "kiz-odasi-dolap.webp",       baslik: "Kız odası — dalga kulplu dolap",        kategori: "yatak",    tur: "foto",   w: 360,  h: 640,  kaynak: "Instagram @see.mimarlik (reel DXM2PrTgvOb)" },
  { dosya: "mutfak-ada.webp",            baslik: "Ada tezgâhlı mutfak",                   kategori: "mutfak",   tur: "foto",   w: 1080, h: 1080, kaynak: "Google İşletme Profili" },
  { dosya: "mutfak-avize.webp",          baslik: "Kristal avizeli mutfak",                kategori: "mutfak",   tur: "foto",   w: 360,  h: 640,  kaynak: "Instagram @see.mimarlik (reel DTV1qa7DMaj)" },
  { dosya: "banyo-avize.webp",           baslik: "Mozaik duvarlı banyo",                  kategori: "banyo",    tur: "render", w: 1080, h: 1350, kaynak: "Google İşletme Profili" },
  { dosya: "surgu-panel.webp",           baslik: "Lamel sürgü panel",                     kategori: "mobilya",  tur: "foto",   w: 720,  h: 1280, kaynak: "Google İşletme Profili" },
  { dosya: "kemerli-dolap.webp",         baslik: "Kemerli dolap kapağı",                  kategori: "mobilya",  tur: "foto",   w: 361,  h: 640,  kaynak: "Instagram @see.mimarlik (reel DgsBGF6N97g)" },
  { dosya: "bank-mobilya.webp",          baslik: "Kadife bank — özel üretim",             kategori: "mobilya",  tur: "foto",   w: 361,  h: 640,  kaynak: "Instagram @see.mimarlik (reel Dg-p2Qvx9ru)" },
  { dosya: "aplik-detay.webp",           baslik: "Duvar apliği detayı",                   kategori: "mobilya",  tur: "foto",   w: 361,  h: 640,  kaynak: "Instagram @see.mimarlik (reel DYVEd89ieyc)" },
  { dosya: "villa-cephe.webp",           baslik: "Villa cephesi",                         kategori: "dis",      tur: "render", w: 1080, h: 1254, kaynak: "Google İşletme Profili" },
  { dosya: "peyzaj-teras.webp",          baslik: "Ahşap deck ve ateş çukurlu bahçe",      kategori: "dis",      tur: "render", w: 1080, h: 1254, kaynak: "Google İşletme Profili" },
  { dosya: "balkon-tasarim.webp",        baslik: "Balkon tasarımı",                       kategori: "dis",      tur: "render", w: 360,  h: 640,  kaynak: "Instagram @see.mimarlik (reel DTI0-E1DPzW)" },
  { dosya: "uygulama-salon.webp",        baslik: "Uygulama aşamasında salon",             kategori: "uygulama", tur: "saha",   w: 1200, h: 1600, kaynak: "Google İşletme Profili" }

  /* ÖRNEK — plan eklemek için:
  ,{ dosya: "incek-villa-zemin-kat.webp", baslik: "İncek Villa — zemin kat planı", kategori: "dis", tur: "plan", w: 1400, h: 990, kaynak: "SEE Mimarlık arşivi" }
  */
];
