# GEMINI.md — Panduan & Batasan Proyek

Dokumen ini adalah acuan wajib bagi AI (Gemini/Claude/Copilot, dsb) saat membantu membangun, mengedit, atau menambah fitur pada proyek ini. Ikuti semua batasan di bawah ini sebelum menulis atau mengubah kode.

## 1. Ringkasan Proyek
Website statis berisi **ucapan ulang tahun personal** untuk orang tersayang.
Format konten: **kartu (card) bertahap** — pengguna menekan tombol **"Next"** untuk berpindah dari satu card ke card berikutnya, seperti membaca cerita/slide singkat berisi pesan ulang tahun.

## 2. Tujuan
- Memberikan pengalaman yang **hangat, romantis, dan personal**.
- Website harus terasa seperti "surat cinta digital", bukan template generik.
- Sederhana untuk di-deploy ke **Vercel** tanpa backend/database.

## 3. Tech Stack (Wajib Dipatuhi)
- **Framework:** Next.js (App Router, versi terbaru stabil). Gunakan **Static Export** (`output: 'export'` di `next.config.js`) atau default deployment Vercel untuk Next.js — tidak boleh ada API route/server action yang menyimpan data ke database.
- **Styling:** Tailwind CSS. Semua styling utama menggunakan utility class Tailwind, hindari CSS custom berlebihan kecuali untuk animasi/keyframe khusus yang tidak bisa dicover Tailwind.
- **Bahasa:** TypeScript diutamakan (`.tsx`) agar kode lebih rapi dan aman, kecuali pengguna secara eksplisit minta JavaScript biasa.
- **Tidak ada backend/database sungguhan.** Semua data (nama, pesan, foto, urutan card) disimpan sebagai konstanta/array lokal di dalam kode (misal di file `data/cards.ts`), bukan lewat CMS atau API eksternal.
- Struktur folder mengikuti konvensi Next.js App Router standar (`app/`, `components/`, `data/`, `public/`) agar langsung kompatibel dengan Vercel tanpa konfigurasi tambahan.
- Semua aset (gambar, font, musik jika ada) disimpan di folder `public/` atau memakai `next/font` untuk Google Fonts — jangan pakai placeholder link yang bisa mati.
- Kode harus rapi, memakai komponen yang reusable (misal komponen `<Card />`, `<NextButton />`), dan mudah di-edit ulang oleh pemilik proyek (mengganti nama, pesan, tanggal, foto cukup di satu file data).

## 3a. Library Animasi & Efek Visual yang Direkomendasikan
Gunakan library berikut sesuai kebutuhan — pilih secukupnya, jangan pasang semua sekaligus agar tetap ringan:

- **Framer Motion** *(prioritas utama)* — untuk transisi antar card (fade/slide/scale), animasi tombol Next, dan micro-interaction. Library paling natural dipakai bersama Next.js App Router.
- **canvas-confetti** — untuk efek confetti/hati beterbangan di card spesial/penutup.
- **react-tsparticles** atau **tsparticles** — untuk efek partikel lembut di background (kelopak bunga jatuh, kilau/sparkle, bintang mengambang) dengan tema pink & putih.
- **Lucide React** — untuk ikon (hati, bintang, panah) yang ringan dan konsisten dengan estetika modern.
- **clsx** / **tailwind-merge** — utilitas kecil untuk mengelola className secara dinamis dengan rapi.

Catatan:
- Framer Motion wajib dipakai minimal untuk transisi card, karena ini inti dari pengalaman "next ke card selanjutnya".
- Library partikel/confetti bersifat opsional/pemanis — pastikan tidak membuat halaman berat atau patah-patah di HP.
- Hindari menambahkan library animasi lain (GSAP, Three.js, dsb) kecuali diminta eksplisit, karena akan menambah kompleksitas dan ukuran bundle tanpa kebutuhan mendesak.

## 4. Tema Visual (Wajib Dipatuhi)
- **Warna dominan:** pink & putih (boleh tambah aksen merah muda tua/gold tipis untuk kesan mewah, tapi pink & putih tetap dominan).
- **Nuansa:** romantis, lembut, penuh cinta — gunakan elemen seperti:
  - Hati (❤️ / SVG heart), bunga, kelopak jatuh (petal animation), bintang/kilau lembut.
  - Font dengan sentuhan elegan/handwritten untuk judul (misalnya Google Fonts: *Dancing Script*, *Great Vibes*, *Playfair Display*), dan font yang tetap mudah dibaca untuk isi pesan.
- **Bukan** desain flat/corporate/kaku. Hindari warna tajam seperti merah terang, biru, hitam pekat sebagai warna utama.
- Transisi antar card harus **halus** (fade/slide), bukan berpindah kasar/instan.
- Boleh menambahkan efek kecil seperti confetti hati, animasi hover pada tombol, atau glow lembut — selama tidak mengganggu keterbacaan pesan.

## 5. Struktur Interaksi (Wajib Dipatuhi)
- Website terdiri dari **beberapa card** berurutan (misal: pembukaan → kenangan/isi pesan → penutup/ucapan spesial).
- Setiap card menampilkan satu bagian pesan/foto.
- Ada tombol **"Next"** (dan idealnya "Back") untuk navigasi antar card.
- Card terakhir bisa berisi elemen spesial (misalnya animasi hati, tombol "Kejutan", atau ucapan penutup besar).
- Navigasi harus jelas terlihat, tidak tersembunyi, dan bisa dipakai di **mobile maupun desktop** (harus responsif).

## 6. Konten
- Isi teks (nama, pesan, tanggal) akan diberikan terpisah oleh pemilik proyek — AI **tidak boleh mengarang nama orang sungguhan** tanpa diminta; gunakan placeholder yang jelas seperti `[Nama]`, `[Pesan di sini]` jika belum diberikan.
- AI boleh membantu menuliskan draf ucapan romantis jika diminta, tapi tetap tanyakan detail (nama panggilan, kenangan, gaya bahasa) bila belum ada.

## 7. Yang TIDAK Boleh Dilakukan AI
- Jangan menambahkan backend/server-side logic sungguhan (database, form submission ke server, auth, dsb) — API route Next.js hanya boleh dipakai jika benar-benar diperlukan dan tidak menyimpan data pengguna.
- Jangan menggunakan warna tema di luar pink & putih sebagai dominan tanpa persetujuan.
- Jangan mengubah konsep dari "card bertahap dengan tombol Next" menjadi single-page-scroll panjang, kecuali diminta eksplisit.
- Jangan menambahkan library animasi/framework berat di luar yang direkomendasikan pada bagian 3a (misalnya GSAP, Three.js, animasi 3D kompleks) tanpa alasan jelas — utamakan performa ringan agar cepat dibuka di HP.
- Jangan menulis CSS custom besar-besaran jika bisa dicapai dengan utility class Tailwind.
- Jangan hardcode API key atau kredensial apa pun (proyek ini statis, tidak butuh itu).

## 8. Deployment
- Target akhir: **Vercel**, deploy langsung dari repo Next.js (tidak perlu static export manual kecuali diminta — Vercel native mendukung Next.js sepenuhnya).
- Pastikan tidak ada konfigurasi yang mengharuskan environment variable/server function kecuali benar-benar diminta.
- Tidak perlu `vercel.json` khusus untuk proyek ini kecuali ada kebutuhan routing/redirect tambahan.
- Pastikan `package.json` hanya berisi dependency yang benar-benar dipakai (Next.js, Tailwind, Framer Motion, dan library opsional dari bagian 3a jika digunakan) agar build tetap cepat.

## 9. Prioritas Saat Ada Ambiguitas
Jika instruksi pengguna kurang detail, AI harus tetap:
1. Mempertahankan tema pink & putih romantis.
2. Mempertahankan struktur card + tombol Next.
3. Memilih pendekatan paling sederhana dan ringan (vanilla HTML/CSS/JS) kecuali diminta lain.

