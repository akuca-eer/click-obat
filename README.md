# Click.Obat — Telefarmasi & Apotek Digital

**Click.Obat** adalah aplikasi web telefarmasi dan apotek digital berbasis React dengan gaya visual **Playful Neobrutalism** (`Plus Jakarta Sans` & `Inter`, border tegas `#111111`, serta sistem animasi Transitions.dev). Rancangan sistem di dalam `App.jsx` menggabungkan katalog obat adaptif, konsultasi farmasi berbasis AI dengan eskalasi apoteker, verifikasi resep, dan panel manajemen multi-peran dalam satu alur aplikasi.

## Arsitektur & Pembagian Portal

Aplikasi membagi pengalaman pengguna ke dalam lima modul tampilan utama berdasarkan peran (_role-based access_):

| Portal / Modul        | Komponen           | Fungsi Utama                                                                          |
| :-------------------- | :----------------- | :------------------------------------------------------------------------------------ |
| **Halaman Publik**    | `GuestView`        | Katalog obat publik, statistik mitra, artikel edukasi, dan asisten AI mengambang.     |
| **Autentikasi**       | `AuthView`         | Login & registrasi (OTP WhatsApp, Google Login) dengan pemisahan akses peran.         |
| **Portal Pasien**     | `UserPortalView`   | Katalog adaptif sesuai umur, keranjang & _checkout_, unggah resep, dan lacak pesanan. |
| **Panel Apoteker**    | `ApotekerPortal`   | Verifikasi resep, ruang chat pasien (_live takeover_ AI), dan riwayat klinis (CRUD).  |
| **Panel Super Admin** | `SuperAdminPortal` | Manajemen stok obat, legalitas apotek, log keamanan, dan _omnichannel_ (CRUD).        |

## Fitur Inti Sistem

1. **Mesin Asisten AI Farmasi Bertingkat**
   - Menjawab pertanyaan seputar obat dan keluhan kesehatan menggunakan alur cadangan bertingkat: **Pollinations AI** (`text.pollinations.ai`) → **Wikipedia API (ID/EN)** → basis pengetahuan klinis terverifikasi (`VERIFIED_PHARMACY_FACTS`).
   - Dilengkapi penyaringan topik kesehatan (`HEALTH_TOPIC_KEYWORDS`) dan opsi eskalasi konsultasi ke apoteker berlisensi.

2. **Alur Transaksi & Resep Digital**
   - Mendukung pembelian langsung maupun lewat keranjang, pemilihan metode pengiriman dan pembayaran, kode promo, serta unggah resep untuk obat keras (_requiresRx_).
   - Notifikasi status interaktif berbasis modal pop-up (`StatusPopupModal`).

3. **Persistensi Data `localStorage` dengan Auto-TTL**
   - Seluruh state aplikasi (keranjang, pesanan, antrean resep, inventaris obat, ulasan, dan sesi) dikelola melalui _custom hook_ `useLocalStorageState` dengan prefix `clickobat_*`.
   - Dilengkapi pembersihan otomatis data lokal setelah **24 jam** (`CLICKOBAT_STORAGE_TTL_MS`).

4. **Kontrol Operasional & Halaman Fallback**
   - **Splash Intro (`SplashIntro`)**: Animasi pembuka saat aplikasi dimuat.
   - **Auto-Maintenance (`MaintenancePage`)**: Halaman pemeliharaan otomatis terjadwal pada pukul **21.00 – 06.00 WIB**.
   - **Error Fallback (`SystemErrorPage`)**: Halaman penanganan gangguan sistem.

## Akun Akses Khusus (Seed Demo)

Pendaftaran pengguna baru secara bawaan diarahkan ke peran pasien (`user`). Akses staf dibatasi melalui email terdaftar pada `RESERVED_ACCOUNTS`:

- **Apoteker**: `apoteker@gmail.com` (`apt. Ryu Hasan, S.Farm.`)
- **Super Admin**: `admin@gmail.com` (`Super Admin Click.Obat`)

## Struktur Teknologi

- **Frontend**: React (`useState`, `useEffect`, `useMemo`, `useRef`, `createPortal`)
- **Styling**: Tailwind CSS & custom Neobrutalism CSS tokens (`TRANSITIONS_DEV_CSS`)
- **Penyimpanan**: Browser `localStorage` (dengan TTL 24 jam)
- **Integrasi Eksternal**: Pollinations AI, Wikipedia REST API, serta tautan konsultasi WhatsApp

## salamswaras by developer — M🧿 (Eca Elysia Re as Mangestur)
