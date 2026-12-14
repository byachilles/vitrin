export const categories = ["Tümü", "Giyim", "Aksesuar", "Ev"]

export const products = [
  {
    id: "keten-gomlek",
    name: "Keten Oversize Gömlek",
    category: "Giyim",
    price: 1890,
    compareAt: 2490,
    keywords: "keten gömlek beyaz oversize",
    blurb: "Yıkanmış Avrupa keteni, düşük omuz, gizlenmiş pat.",
    description:
      "Gün boyu nefes alan, gömlek kadar hafif ve ince bir ceket kadar örtülü bir kesim. Düşük omuz ve uzun kol, kumaşın kendi kırışıklığını desenin parçası haline getirir.",
    images: ["/products/gomlek-1.jpg", "/products/gomlek-2.jpg", "/products/gomlek-3.jpg"],
    variant: { label: "Beden", options: ["XS", "S", "M", "L", "XL"] },
    personalization: null,
  },
  {
    id: "yun-palto",
    name: "Yün Kruvaze Palto",
    category: "Giyim",
    price: 6490,
    compareAt: 7990,
    keywords: "yün palto kaban kruvaze",
    blurb: "Diz hizasında kruvaze kapama, astarsız yün karışım.",
    description:
      "Çift ilik kapanan, omzu oturan ve eteği dizde biten bir palto. Astarsız olduğu için ağır durmaz; rüzgârlı günlerde tek kat yeter.",
    images: ["/products/palto-1.jpg", "/products/palto-2.jpg", "/products/palto-3.jpg"],
    variant: { label: "Beden", options: ["S", "M", "L"] },
    personalization: null,
  },
  {
    id: "saddle-canta",
    name: "Saddle Deri Çanta",
    category: "Aksesuar",
    price: 4290,
    compareAt: 4990,
    keywords: "deri çanta saddle omuz",
    blurb: "Bitkisel tabaklanmış deri, tek göz, çıkarılabilir askı.",
    description:
      "Saddle formunda, tek bölmeli bir omuz çantası. Deri kullanıldıkça açılır; askı çıkarılınca elde de taşınır.",
    images: ["/products/canta-1.jpg", "/products/canta-2.jpg", "/products/canta-3.jpg"],
    variant: null,
    personalization: {
      label: "Kişiselleştirme notu",
      placeholder: "Baş harf ya da kısa bir not (ör. A.K.)",
    },
  },
  {
    id: "ipek-fular",
    name: "İpek Fular",
    category: "Aksesuar",
    price: 890,
    compareAt: 1190,
    keywords: "ipek fular eşarp renk",
    blurb: "90×90 ipek twill, elde kıvrılan kenar.",
    description:
      "Ceket yakasına, çanta sapına ya da saça bağlanan kare bir fular. Kenarlar elde kıvrılır; baskı her renk yolunda aynı deseni taşır.",
    images: ["/products/fular-1.jpg", "/products/fular-2.jpg", "/products/fular-3.jpg"],
    variant: { label: "Renk", options: ["Terrakota", "Zeytin", "Krem"] },
    syncImage: true,
    personalization: null,
  },
  {
    id: "seramik-fincan",
    name: "Seramik Fincan",
    category: "Ev",
    price: 640,
    compareAt: 780,
    keywords: "seramik fincan kupa stoneware",
    blurb: "240 ml stoneware, mat sır, kalın kulp.",
    description:
      "Elde çekilmiş stoneware fincan. Mat sır ışığı yutar; kulp iki parmakla oturur. Bulaşık makinesine girebilir.",
    images: ["/products/fincan-1.jpg", "/products/fincan-2.jpg", "/products/fincan-3.jpg"],
    variant: null,
    personalization: {
      label: "Kişiselleştirme notu",
      placeholder: "İsim, tarih ya da hediye notu",
    },
  },
  {
    id: "soya-mumu",
    name: "Soya Mumu Üçlüsü",
    category: "Ev",
    price: 520,
    compareAt: 690,
    keywords: "mum soya koku hediye",
    blurb: "Portakal çiçeği, incir yaprağı ve tütün. Üç küçük cam.",
    description:
      "Üç koku, üç kısa yanış. Pamuk fitil is bırakmaz; camlar bittikten sonra kalemlik olarak kalır.",
    images: ["/products/mum-1.jpg", "/products/mum-2.jpg", "/products/mum-3.jpg"],
    variant: { label: "Koku", options: ["Portakal çiçeği", "İncir yaprağı", "Tütün"] },
    personalization: {
      label: "Kişiselleştirme notu",
      placeholder: "Hediye kartına yazılacak kısa not",
    },
  },
  {
    id: "kasmir-atki",
    name: "Kaşmir Atkı",
    category: "Aksesuar",
    price: 1690,
    compareAt: 2100,
    keywords: "kaşmir atkı şal yün",
    blurb: "İki kat kaşmir, saçak kenar, iki tur boyunluk.",
    description:
      "İnce ama sıcak tutan iki kat kaşmir. Saçaklar elde bağlanır; atkı yakasının içine gizlenecek kadar hafiftir.",
    images: ["/products/atki-1.jpg", "/products/atki-2.jpg", "/products/atki-3.jpg"],
    variant: { label: "Renk", options: ["Kömür", "Deve", "Ekru"] },
    syncImage: true,
    personalization: null,
  },
  {
    id: "ince-saat",
    name: "İnce Kasa Kol Saati",
    category: "Aksesuar",
    price: 3890,
    compareAt: 4590,
    keywords: "saat kol saati deri kordon",
    blurb: "36 mm kasa, safir cam, bej dana derisi kordon.",
    description:
      "Saniye kolu olmayan sade bir kadran. Safir cam çizilmeye dayanır; kordon zamanla bileğe göre açılır.",
    images: ["/products/saat-1.jpg", "/products/saat-2.jpg", "/products/saat-3.jpg"],
    variant: null,
    personalization: {
      label: "Kişiselleştirme notu",
      placeholder: "Kasa arkasına kazınacak kısa yazı",
    },
  },
]

export function discountPercent(product) {
  if (!product.compareAt || product.compareAt <= product.price) return 0
  return Math.round((1 - product.price / product.compareAt) * 100)
}

export function formatPrice(value) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value)
}

export function matchesQuery(product, query) {
  const q = query.trim().toLocaleLowerCase("tr-TR")
  if (!q) return true
  const haystack = [
    product.name,
    product.category,
    product.keywords,
    product.blurb,
    product.description,
    ...(product.variant?.options ?? []),
  ]
    .join(" ")
    .toLocaleLowerCase("tr-TR")
  return haystack.includes(q)
}

export function getProduct(id) {
  return products.find((product) => product.id === id) ?? null
}
