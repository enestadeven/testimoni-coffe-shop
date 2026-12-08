# Seduh Senja

Website kedai kopi dengan karakter editorial yang hangat: krem seperti kertas, cokelat espresso, terakota, dan sage. Dibangun mobile-first dengan Next.js App Router, TypeScript, dan CSS biasa — tanpa Tailwind, tanpa backend.

Semua teks, menu, harga, dan foto contoh bisa diganti dari sedikit tempat. Keranjang tersimpan di `localStorage`, lalu checkout dikirim sebagai pesan WhatsApp yang sudah tersusun rapi.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Untuk versi produksi:

```bash
npm run build
npm run start
```

Butuh Node.js 20+ (diuji dengan Node 26).

## Yang perlu diganti sebelum online

1. **Nomor WhatsApp** — buka `lib/data.ts`, ganti `whatsappNumber` dan `whatsappDisplay`. Nomor harus diawali kode negara tanpa `+`, misalnya `6281234567890`.
2. **Alamat, jam buka, email, Instagram, area antar** — semuanya ada di objek `site` pada `lib/data.ts`.
3. **Menu dan harga** — array `products` dan `bundles` di file yang sama.
4. **Testimoni** — array `testimonials` (nama dan isi saat ini fiktif).
5. **Kutipan pendiri** — teks dan nama pada `components/StorySection.tsx` juga contoh; sesuaikan dengan cerita asli.
6. **Foto** — ganti file di `public/images/` dengan nama file yang sama, atau ubah path di `lib/data.ts`.
7. **Domain** — ganti `metadataBase` di `app/layout.tsx` jika sudah punya domain asli.
8. **Warna dan tipografi** — token warna ada di bagian `:root` pada `app/globals.css`. Font diatur di `app/layout.tsx` (Fraunces + Plus Jakarta Sans).

## Struktur

```
app/
  layout.tsx        Font, metadata, provider keranjang, header & drawer
  page.tsx          Susunan seluruh section
  globals.css       Design token, styling, dan breakpoint responsif
  icon.svg          Favicon
components/
  Header.tsx        Navigasi, menu seluler, tombol keranjang
  Hero.tsx          Bagian pembuka + kolase foto + stamp
  Ticker.tsx        Pita informasi berjalan
  MenuSection.tsx   Filter kategori + katalog produk
  StorySection.tsx  Cerita, proses, dan foto kedai
  BundlesSection.tsx
  Testimonials.tsx
  OrderSteps.tsx    Tiga langkah + contoh pesan WhatsApp
  Footer.tsx
  CartProvider.tsx  State keranjang + penyimpanan localStorage
  CartDrawer.tsx    Drawer checkout, ongkir, jadwal, pesan WhatsApp
  AddButton.tsx     Tombol tambah dengan umpan balik singkat
  SectionHead.tsx   Judul section yang konsisten
  icons.tsx         Ikon SVG inline (tanpa library ikon)
lib/
  data.ts           SEMUA konten yang bisa diedit
  format.ts         Format rupiah
  whatsapp.ts       Penyusun pesan checkout
public/images/      Foto contoh
```

## Cara kerja keranjang & checkout

- Menekan **Tambah** menyimpan item ke state dan `localStorage` (`seduh-senja-cart-v1`).
- Keranjang menghitung subtotal, ongkir, dan total secara otomatis.
- Ongkir gratis untuk pengantaran mulai Rp150.000; pickup selalu tanpa ongkir.
- Pilihan jadwal, nama, dan catatan ikut masuk ke pesan WhatsApp.
- Pesan dibuka lewat `wa.me` di tab baru. Tidak ada pembayaran online atau database. Konfirmasi dan pembayaran dilakukan lewat chat.

Ubah aturan ongkir di objek `site`: `freeShippingMin`, `shippingFee`, dan `deliveryArea`.

## Foto

Foto contoh di `public/images/` berasal dari **StockSnap.io** dengan lisensi **CC0** (bebas dipakai, termasuk komersial), disimpan lokal agar tidak bergantung pada hotlink. Untuk brand asli, ganti dengan foto produk sendiri — rasio yang dipakai:

- Hero: potret 4:5
- Kartu menu: lanskap (dipotong 4:3 di layar kecil, 16:10 untuk bundling)
- Cerita: potret 4:5 + sisipan persegi

`next/image` mengurus resize dan format modern secara otomatis. Jika menambah foto baru, cukup letakkan di `public/images/` lalu rujuk dengan `/images/nama-file.jpg`.

## Catatan aksesibilitas & performa

- Navigasi bisa dipakai dengan keyboard; drawer keranjang memerangkap fokus dan bisa ditutup dengan `Esc`.
- Animasi dimatikan otomatis saat pengguna mengaktifkan `prefers-reduced-motion`.
- Semua gambar punya alt text, tombol punya label, dan kontras warna mengikuti palet gelap-terang yang aman.
- Halaman sepenuhnya statis (SSG) dan bisa di-deploy ke Vercel, Netlify, atau hosting Node biasa.

## Deploy cepat ke Vercel

1. Unggah folder ini ke repositori GitHub.
2. Impor repositori di Vercel.
3. Framework otomatis terdeteksi sebagai Next.js — tidak perlu konfigurasi tambahan.
4. Setelah domain aktif, perbarui `metadataBase` di `app/layout.tsx`.
