/**
 * Semua konten website ada di file ini.
 * Ubah teks, harga, foto, dan daftar menu di sini — komponen akan mengikuti.
 */

export const site = {
  name: "Seduh Senja",
  tagline: "Kopi segar, sampai sebelum senja.",
  url: "https://seduhsenja.id", // ganti dengan domain asli saat sudah online
  description:
    "Kopi botolan segar, biji sangrai single origin, dan paket langganan kopi dari Bandung. Diseduh harian, diantar rapi atau siap pickup.",
  whatsappNumber: "6281234567890", // ganti dengan nomor asli, format 62...
  whatsappDisplay: "+62 812-3456-7890",
  instagramHandle: "@seduhsenja",
  instagramUrl: "https://instagram.com/seduhsenja",
  email: "halo@seduhsenja.id",
  city: "Bandung",
  address: "Jl. Cigadung Raya No. 14, Cigadung, Bandung",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Cigadung+Raya+No.+14+Bandung",
  hours: "Setiap hari, 07.00–21.00",
  pickupHours: "Pickup 08.00–20.00",
  roastDays: "Selasa & Jumat",
  responseTime: "±15 menit di jam buka",
  freeShippingMin: 150000,
  shippingFee: 12000,
  deliveryArea: "Bandung kota & sekitarnya",
} as const;

export type CategoryId =
  | "all"
  | "bottled"
  | "beans"
  | "bundles"
  | "noncoffee";

export const categories: { id: CategoryId; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "bottled", label: "Botolan" },
  { id: "beans", label: "Biji & Manual Brew" },
  { id: "bundles", label: "Bundling & Literan" },
  { id: "noncoffee", label: "Non-Coffee" },
];

export type CartItemBase = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image?: string;
  imageAlt?: string;
  tag?: string;
};

export type Product = CartItemBase & {
  category: Exclude<CategoryId, "all">;
  description: string;
  notes: string[];
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: "senja-susu",
    name: "Senja Susu",
    category: "bottled",
    price: 35000,
    unit: "250 ml",
    description:
      "Espresso dua shot, susu segar, dan gula aren cair. Manisnya pas — cukup menemani sore, tanpa menutupi karakter kopinya.",
    notes: ["Karamel", "Susu segar", "Gula aren"],
    image: "/images/senja-susu.jpg",
    imageAlt: "Segelas es kopi susu dengan sedotan di atas meja kayu",
    tag: "Paling dicari",
  },
  {
    id: "hitam-botol",
    name: "Hitam Botol",
    category: "bottled",
    price: 32000,
    unit: "250 ml",
    description:
      "Cold brew yang diseduh dingin selama 18 jam. Pekat, bersih, dengan sentuhan fruity di akhir tegukan.",
    notes: ["Cold brew 18 jam", "Cokelat pekat", "Fruity"],
    image: "/images/hitam-botol.jpg",
    imageAlt: "Kopi hitam dingin dalam gelas di atas meja kayu",
    tag: "Tanpa gula",
  },
  {
    id: "pandan-latte",
    name: "Pandan Latte",
    category: "bottled",
    price: 38000,
    unit: "250 ml",
    description:
      "Pandan wangi yang lembut bertemu espresso dan susu. Rasa yang akrab, tapi tetap terasa seperti kopi.",
    notes: ["Pandan", "Vanila", "Creamy"],
    image: "/images/pandan-latte.jpg",
    imageAlt: "Latte dengan coffee beans di sekitarnya",
  },
  {
    id: "butterscotch-cold-brew",
    name: "Butterscotch Cold Brew",
    category: "bottled",
    price: 40000,
    unit: "250 ml",
    description:
      "Cold brew dengan saus butterscotch rumahan dan sejumput garam laut. Manis legit yang bikin susah berhenti.",
    notes: ["Butterscotch", "Garam laut", "Manis legit"],
    image: "/images/butterscotch.jpg",
    imageAlt: "Dua gelas minuman kopi dingin di atas meja restoran",
    tag: "Baru",
  },
  {
    id: "gayo-wine-natural",
    name: "Gayo Wine Natural",
    category: "beans",
    price: 95000,
    unit: "200 g",
    description:
      "Dari kebun kecil di dataran tinggi Gayo. Proses natural yang berani: anggur merah, blackcurrant, dan cokelat di akhir.",
    notes: ["Anggur merah", "Blackcurrant", "Cokelat"],
    image: "/images/gayo.jpg",
    imageAlt: "Biji kopi sangrai dalam cangkir",
    tag: "Single origin",
  },
  {
    id: "toraja-sapan",
    name: "Toraja Sapan",
    category: "beans",
    price: 90000,
    unit: "200 g",
    description:
      "Rempah hangat dan gula aren, dengan body yang tebal. Nyaman diseduh V60, French press, maupun espresso.",
    notes: ["Gula aren", "Rempah", "Nutty"],
    image: "/images/toraja.jpg",
    imageAlt: "Biji kopi sangrai cokelat tua",
    tag: "Roast medium",
  },
  {
    id: "kintamani-honey",
    name: "Kintamani Honey",
    category: "beans",
    price: 98000,
    unit: "200 g",
    description:
      "Proses honey dari Kintamani yang ringan dan cerah. Jeruk segar, madu, dan bunga kering — cocok untuk pagi yang tenang.",
    notes: ["Jeruk", "Madu", "Floral"],
    image: "/images/kintamani.jpg",
    imageAlt: "Biji kopi sangrai dengan tekstur kasar",
    tag: "Roast light",
  },
  {
    id: "drip-bag-senja",
    name: "Drip Bag Senja",
    category: "beans",
    price: 45000,
    unit: "isi 5",
    description:
      "Lima drip bag berisi campuran Gayo dan Toraja. Cukup air panas dan cangkir — kopi layak kedai di mana saja.",
    notes: ["Praktis", "Bersih", "Filter"],
    image: "/images/drip-bag.jpg",
    imageAlt: "Tangan memegang kantong kopi biji",
    tag: "Buat di mana saja",
  },
  {
    id: "literan-senja-susu",
    name: "Literan Senja Susu",
    category: "bundles",
    price: 110000,
    unit: "1 liter",
    description:
      "Senja Susu dalam ukuran literan. Cukup untuk 4–5 gelas, tinggal tuang dan tambahkan es. Tahan 5 hari di kulkas.",
    notes: ["Hemat", "Siap tuang", "Tahan 5 hari"],
    image: "/images/literan-susu.jpg",
    imageAlt: "Minuman kopi dingin dalam gelas tinggi",
    tag: "Favorit kantor",
  },
  {
    id: "literan-hitam-botol",
    name: "Literan Hitam Botol",
    category: "bundles",
    price: 98000,
    unit: "1 liter",
    description:
      "Cold brew pekat satu liter untuk stok di rumah. Encerkan dengan air atau susu sesuai selera; rasanya tetap tegas.",
    notes: ["Cold brew", "Pekat", "Siap es"],
    image: "/images/literan-coldbrew.jpg",
    imageAlt: "Kopi hitam dingin dalam gelas di atas meja kayu",
  },
  {
    id: "cokelat-klasik",
    name: "Cokelat Klasik",
    category: "noncoffee",
    price: 32000,
    unit: "250 ml",
    description:
      "Dark chocolate asli yang dilelehkan pelan dengan susu. Hangat, pekat, dan tidak terlalu manis.",
    notes: ["Dark chocolate", "Creamy", "Hangat"],
    image: "/images/cokelat.jpg",
    imageAlt: "Cangkir hot chocolate dengan marshmallow",
  },
  {
    id: "teh-serai-madu",
    name: "Teh Serai Madu",
    category: "noncoffee",
    price: 28000,
    unit: "250 ml",
    description:
      "Serai segar, jahe muda, dan madu. Pilihan tepat saat butuh sesuatu yang menenangkan tanpa kafein.",
    notes: ["Serai", "Madu", "Menenangkan"],
    image: "/images/teh-serai.jpg",
    imageAlt: "Cangkir teh herbal hangat",
  },
];

export type Bundle = CartItemBase & {
  compareAt: number;
  unit: string;
  description: string;
  includes: string[];
  note: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
};

export const bundles: Bundle[] = [
  {
    id: "bundle-trio-botol",
    name: "Trio Botol",
    price: 99000,
    compareAt: 105000,
    unit: "3 × 250 ml",
    description:
      "Tiga botol untuk dicoba atau dibagi. Pilih tiga rasa dari seluruh seri botolan.",
    includes: [
      "3 botol 250 ml, bebas pilih rasa",
      "Es batu & paper bag",
      "Kartu seduh + tasting notes",
    ],
    note: "Hemat Rp 6.000",
    image: "/images/senja-susu.jpg",
    imageAlt: "Es kopi susu dalam gelas",
    featured: true,
    tag: "Paling dicari",
  },
  {
    id: "bundle-literan-kantor",
    name: "Literan Kantor",
    price: 199000,
    compareAt: 218000,
    unit: "2 × 1 liter",
    description:
      "Stok rapat pagi untuk tim. Dua literan — satu manis, satu hitam — plus gelas kertas.",
    includes: [
      "Literan Senja Susu 1L",
      "Literan Hitam Botol 1L",
      "10 paper cup + sedotan",
    ],
    note: "Hemat Rp 19.000 · gratis ongkir",
    image: "/images/literan-susu.jpg",
    imageAlt: "Kopi dingin dalam gelas",
    tag: "Untuk kantor",
  },
  {
    id: "bundle-langganan-mingguan",
    name: "Langganan Mingguan",
    price: 129000,
    compareAt: 149000,
    unit: "per minggu",
    description:
      "Kopi datang sendiri tiap Jumat. Bisa dijeda, diganti, atau dihentikan kapan saja.",
    includes: [
      "2 botol 250 ml pilihan",
      "100 g biji sangrai pilihan",
      "Diantar tiap Jumat, tanpa kontrak",
    ],
    note: "Hemat 15%",
    image: "/images/gayo.jpg",
    imageAlt: "Biji kopi sangrai",
    tag: "Langganan",
  },
];

/** Katalog gabungan untuk pencarian item di keranjang. */
export const catalog: Record<string, CartItemBase> = Object.fromEntries(
  [...products, ...bundles].map((item) => [item.id, item]),
);

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Senja Susu-nya jadi alasan saya berhenti mampir ke kedai. Manisnya pas, kopinya masih terasa, dan botolnya selalu datang dalam keadaan dingin.",
    name: "Dinda Prameswari",
    role: "Desainer grafis · Bandung",
    initials: "DP",
  },
  {
    quote:
      "Kami langganan paket mingguan untuk tim. Roast date jelas, rasanya konsisten, dan adminnya cepat balas. Jumat pagi jadi jauh lebih hidup.",
    name: "Rangga Wibisana",
    role: "Operations lead · Bandung",
    initials: "RW",
  },
  {
    quote:
      "Drip bag-nya ikut ke mana-mana. Di kereta pun saya bisa bikin kopi yang rasanya nggak murahan — tasting notes-nya benar-benar kerasa.",
    name: "Alya Rahmawati",
    role: "Penulis & penikmat kopi · Jakarta",
    initials: "AR",
  },
];

export const story = [
  {
    number: "01",
    title: "Biji, bukan sekadar komoditas",
    body: "Kami membeli dari kebun-kebun kecil di Gayo, Toraja, dan Kintamani. Panen terbatas, harga yang adil, dan profil rasa yang bisa kami pertanggungjawabkan.",
  },
  {
    number: "02",
    title: "Sangrai kecil, seduh harian",
    body: "Roasting dilakukan dalam batch 2–5 kg dan tanggal sangrai dicetak di setiap label. Botolan diseduh pagi hari, bukan disimpan berhari-hari.",
  },
  {
    number: "03",
    title: "Dikemas untuk perjalanan",
    body: "Botol food-grade bersegel, ice pack, dan bantalan kertas. Biji masuk valve bag agar tetap bernapas tanpa kehilangan aroma.",
  },
];

export const orderSteps = [
  {
    number: "01",
    title: "Pilih menu",
    body: "Botolan, biji, atau paket langganan. Tambahkan ke keranjang, atau tanya langsung kalau bingung.",
  },
  {
    number: "02",
    title: "Tentukan antar atau pickup",
    body: "Pilih jadwal kirim untuk area Bandung, atau ambil sendiri di kedai tanpa perlu antre.",
  },
  {
    number: "03",
    title: "Checkout via WhatsApp",
    body: "Rincian pesanan otomatis terkirim dan tinggal kirim. Tanpa akun, tanpa formulir panjang.",
  },
];

export const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#cerita", label: "Cerita" },
  { href: "#bundling", label: "Bundling" },
  { href: "#cara-pesan", label: "Cara Pesan" },
];
