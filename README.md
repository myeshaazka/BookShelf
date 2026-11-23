# BookShelf

**Aplikasi Katalog Buku Digital Berbasis React Native dengan Integrasi REST API**

BookShelf adalah aplikasi mobile untuk menjelajahi katalog buku, mencari buku berdasarkan judul/penulis, memfilter kategori, melihat detail buku, dan menyimpan buku favorit. Seluruh data katalog diambil dari REST API Express.js milik sendiri yang terhubung ke database PostgreSQL (Neon), bukan dari API pihak ketiga.

Dibuat untuk **Tugas Akhir Praktikum Pemrograman Perangkat Bergerak — Kelompok 17**.

---

## Daftar Isi

1. [Fitur](#1-fitur)
2. [Teknologi](#2-teknologi)
3. [Struktur Folder](#3-struktur-folder)
4. [Persiapan](#4-persiapan)
5. [Konfigurasi Neon Database](#5-konfigurasi-neon-database)
6. [Menjalankan Backend](#6-menjalankan-backend)
7. [Menjalankan Frontend](#7-menjalankan-frontend)
8. [Menjalankan di Expo Go](#8-menjalankan-di-expo-go)
9. [Menguji API dengan Postman](#9-menguji-api-dengan-postman)
10. [Dokumentasi Endpoint](#10-dokumentasi-endpoint)
11. [Struktur Database](#11-struktur-database)
12. [Konfigurasi Environment](#12-konfigurasi-environment)
13. [Alur Kerja Aplikasi](#13-alur-kerja-aplikasi)
14. [Troubleshooting](#14-troubleshooting)
15. [Mengubah Profil Pengembang](#15-mengubah-profil-pengembang)
16. [Upload ke GitHub](#16-upload-ke-github)
17. [Catatan & Batasan](#17-catatan--batasan)
18. [Checklist Ketentuan Tugas Akhir](#18-checklist-ketentuan-tugas-akhir)

---

## 1. Fitur

### Halaman aplikasi

| Halaman | Keterangan |
|---|---|
| **Beranda (Home)** | Greeting, search bar, section Featured Books, Popular Books, dan Recommended for You. Semua kartu buku bisa diklik menuju detail. |
| **Jelajahi (Explore)** | Katalog seluruh buku dalam grid, pencarian judul/penulis dengan debounce, filter kategori, result count, reset filter. |
| **Favorit (Favorites)** | Daftar favorit dari database, hapus favorit, buka detail, pull-to-refresh, empty state. |
| **Kategori (Categories)** | 8 kategori dari API beserta jumlah buku. Klik kategori untuk melihat daftar bukunya. |
| **Tentang (About)** | Profil aplikasi, deskripsi, data pengembang, versi, teknologi, dan tombol uji koneksi API. |
| **Detail Buku** | Cover, judul, penulis, kategori, rating, tahun, penerbit, halaman, ISBN, sinopsis, status favorit, tombol favorite, dan tombol kembali. |
| **Buku per Kategori** | Banner kategori + daftar buku pada kategori tersebut. |

### Fitur teknis

- Bottom Tab Navigation 5 tab: Beranda, Jelajahi, Favorit, Kategori, Tentang.
- Stack Navigation untuk Detail Buku dan Buku per Kategori.
- Data 100% dari REST API sendiri (21 buku seed, 8 kategori).
- Pencarian berdasarkan judul **dan** penulis (parameterized query `ILIKE`).
- Filter kategori di Explore.
- Favorit persisten di PostgreSQL melalui endpoint `/api/favorites`.
- Status favorit tersinkron di semua halaman lewat React Context + optimistic update.
- Loading state, error state, empty state, dan tombol **Coba Lagi** di setiap halaman data.
- Pull-to-refresh di semua halaman list.
- Cover buku dari URL valid + fallback gradient yang rapi jika gambar gagal dimuat.
- Konfigurasi API terpusat, tidak ada URL yang tersebar di banyak file.
- Deteksi otomatis IP laptop dari Expo dev server (mode LAN).
- Tombol **Uji Koneksi** di halaman Tentang untuk mengecek API + database.
- Backend dengan pemisahan model, controller, route, middleware, dan validasi input.
- Query PostgreSQL menggunakan parameterized query untuk menghindari SQL injection.

---

## 2. Teknologi

| Bagian | Teknologi |
|---|---|
| Frontend | React Native (JavaScript), Expo SDK 58, React 19 |
| Navigasi | React Navigation 7 (Bottom Tabs + Native Stack) |
| HTTP Client | Axios |
| Font | Playfair Display + Inter (expo-google-fonts) |
| Ikon | Ionicons (`@expo/vector-icons`) |
| Backend | Node.js, Express.js 4 |
| Database | PostgreSQL (Neon Database) |
| Driver | `pg` (node-postgres) |
| Konfigurasi | dotenv |
| Dokumentasi API | Postman Collection |

---

## 3. Struktur Folder

```text
BookShelf/
├── app/                          # Frontend React Native + Expo
│   ├── src/
│   │   ├── components/           # Komponen UI reusable
│   │   │   ├── BookCard.js
│   │   │   ├── BookCover.js
│   │   │   ├── BookRow.js
│   │   │   ├── Button.js
│   │   │   ├── CategoryCard.js
│   │   │   ├── CategoryChip.js
│   │   │   ├── Rating.js
│   │   │   ├── Screen.js
│   │   │   ├── ScreenHeader.js
│   │   │   ├── SearchBar.js
│   │   │   ├── SectionHeader.js
│   │   │   └── StateViews.js
│   │   ├── constants/
│   │   │   ├── appInfo.js        # Data aplikasi & pengembang
│   │   │   ├── categories.js     # Warna/ikon kategori
│   │   │   └── config.js         # Konfigurasi base URL API
│   │   ├── context/
│   │   │   └── FavoritesContext.js
│   │   ├── hooks/
│   │   │   ├── useApiData.js
│   │   │   └── useDebouncedValue.js
│   │   ├── navigation/
│   │   │   ├── RootNavigator.js
│   │   │   └── TabNavigator.js
│   │   ├── screens/
│   │   │   ├── AboutScreen.js
│   │   │   ├── BookDetailScreen.js
│   │   │   ├── CategoriesScreen.js
│   │   │   ├── CategoryBooksScreen.js
│   │   │   ├── ExploreScreen.js
│   │   │   ├── FavoritesScreen.js
│   │   │   └── HomeScreen.js
│   │   ├── services/
│   │   │   └── api.js            # Axios instance + fungsi API
│   │   ├── theme/
│   │   │   └── index.js          # Warna, font, spacing, shadow
│   │   └── utils/
│   │       └── format.js
│   ├── .env.example
│   ├── App.js
│   ├── app.json
│   └── package.json
│
├── backend/                      # REST API Express.js
│   ├── scripts/
│   │   └── setupDatabase.js      # Jalankan schema.sql + seed.sql
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── bookController.js
│   │   │   ├── categoryController.js
│   │   │   └── favoriteController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── bookModel.js
│   │   │   ├── categoryModel.js
│   │   │   └── favoriteModel.js
│   │   ├── routes/
│   │   │   ├── bookRoutes.js
│   │   │   ├── categoryRoutes.js
│   │   │   └── favoriteRoutes.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── asyncHandler.js
│   │   │   └── validators.js
│   │   └── index.js
│   ├── .env                      # Kredensial (tidak di-commit)
│   ├── .env.example
│   └── package.json
│
├── database/
│   ├── schema.sql                # DDL tabel + index
│   └── seed.sql                  # 8 kategori + 21 buku
│
├── postman/
│   └── BookShelf.postman_collection.json
│
├── .gitignore
└── README.md
```

---

## 4. Persiapan

### Prasyarat

- **Node.js 18+** dan npm — cek dengan `node --version`.
- **Expo Go** versi yang mendukung **SDK 58** di HP Android.
- Akun **Neon Database** (gratis) — <https://neon.tech>.
- HP dan laptop berada di **jaringan Wi-Fi yang sama**.
- (Opsional) Postman untuk pengujian API.

### Install dependency

Buka terminal di root folder `BookShelf`:

```bash
cd backend
npm install

cd ../app
npm install
```

---

## 5. Konfigurasi Neon Database

1. Buat akun di <https://console.neon.tech> lalu buat project baru (misalnya `bookshelf`).
2. Buka project → tombol **Connect** → pilih connection string untuk **Node.js**.
3. Salin connection string yang bentuknya seperti:

   ```text
   postgresql://neondb_owner:PASSWORD@ep-xxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```

4. Di folder `backend`, salin `.env.example` menjadi `.env` lalu isi:

   ```env
   DATABASE_URL=postgresql://neondb_owner:PASSWORD@ep-xxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   PORT=5000
   NODE_ENV=development
   DATABASE_SSL=true
   ```

   > `backend/.env` sudah tersedia dengan placeholder. Ganti bagian `USER`, `PASSWORD`, dan `HOST`.
   > File `.env` sudah masuk `.gitignore` sehingga tidak akan terunggah ke GitHub.

5. Jalankan setup database:

   ```bash
   cd backend
   npm run db:setup
   ```

   Script ini menjalankan `database/schema.sql` lalu `database/seed.sql`, dan menghasilkan:

   ```text
   Schema berhasil dibuat.
   Seed data berhasil dimasukkan.
   Selesai: 8 kategori, 21 buku.
   ```

   **Alternatif manual:** buka **SQL Editor** di dashboard Neon, tempel isi `database/schema.sql`, jalankan, lalu tempel isi `database/seed.sql` dan jalankan.

6. Cek di Neon Table Editor: tabel `categories`, `books`, dan `favorites` sudah berisi data.

> Catatan: `npm run db:setup` akan **menghapus dan membuat ulang** tabel `books`, `categories`, dan `favorites` (lihat bagian `DROP TABLE` di `schema.sql`). Jangan jalankan jika sudah ada data penting yang ingin dipertahankan.

---

## 6. Menjalankan Backend

```bash
cd backend
npm run dev
```

Atau untuk mode production sederhana:

```bash
npm start
```

Output yang diharapkan:

```text
==============================================
  BookShelf API berjalan
==============================================
  Lokal       : http://localhost:5000
  Jaringan    : http://192.168.1.10:5000
  Health      : http://localhost:5000/api/health
  Database    : DATABASE_URL terisi
==============================================
```

Uji cepat di browser:

- <http://localhost:5000/api/health>
- <http://localhost:5000/api/books>
- <http://localhost:5000/api/categories>

Jika `DATABASE_URL` belum diisi, API tetap berjalan tetapi endpoint data akan mengembalikan **503** dengan pesan bahwa database belum terhubung.

---

## 7. Menjalankan Frontend

```bash
cd app
npx expo start --lan
```

Scan QR code dengan aplikasi **Expo Go** di HP Android.

### Konfigurasi API URL

Frontend **tidak** menyebar URL API di banyak file. Semua konfigurasi ada di:

- `app/src/constants/config.js` — logika base URL
- `app/src/services/api.js` — Axios instance dan semua request

Ada dua cara menentukan alamat backend:

#### A. Otomatis (disarankan saat development)

Aplikasi membaca IP laptop dari Expo dev server (`Constants.expoConfig.hostUri`) dan otomatis memakai:

```text
http://<IP-LAPTOP>:5000/api
```

Selama HP dan laptop berada di Wi-Fi yang sama dan Expo dijalankan dengan mode **LAN**, aplikasi langsung terhubung tanpa mengedit IP.

#### B. Manual melalui `app/.env`

Jika deteksi otomatis tidak sesuai (misalnya port backend berbeda), buat file `app/.env`:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.10:5000/api
```

Ganti `192.168.1.10` dengan IPv4 laptop. Jalankan ulang Expo dengan:

```bash
npx expo start --clear
```

> **Penting:** jangan gunakan `localhost` atau `127.0.0.1` di HP. `localhost` di HP menunjuk ke HP itu sendiri, bukan laptop. URL wajib diakhiri `/api`.

Cek IP laptop:

```bash
ipconfig
```

Lihat bagian `Wireless LAN adapter Wi-Fi` → `IPv4 Address`.

---

## 8. Menjalankan di Expo Go

1. Pastikan HP dan laptop terhubung ke **Wi-Fi yang sama**.
2. Jalankan backend: `cd backend && npm run dev`.
3. Buka firewall Windows jika diminta (izinkan Node.js pada **Private network**).
4. Uji dari browser HP: `http://<IP-LAPTOP>:5000/api/health`. Harus muncul JSON `"database": "connected"`.
5. Jalankan frontend: `cd app && npx expo start --lan`.
6. Buka **Expo Go** → **Scan QR code** yang muncul di terminal.
7. Tunggu bundel selesai. Aplikasi BookShelf akan tampil.
8. Buka tab **Tentang** → tekan **Uji Koneksi** untuk memastikan API dan database terhubung.

Jika backend memakai port lain (misalnya `3000`), ubah `PORT` di `backend/.env` **dan** `EXPO_PUBLIC_API_URL` di `app/.env`.

> Mode `--tunnel` hanya meneruskan koneksi ke Metro bundler, bukan ke backend port 5000. Untuk pengujian dengan tunnel, backend harus di-deploy/publik. Cara paling sederhana untuk praktikum adalah mode **LAN**.

### Menjalankan di browser Chrome (Expo Web)

Frontend juga bisa dijalankan sebagai web app tanpa HP:

```bash
cd app
npm run web
```

Lalu buka <http://localhost:8081> di Chrome. Dependensi web (`react-native-web`, `@expo/metro-runtime`, `react-dom`) sudah terpasang.

Agar web memakai backend lokal, jalankan dengan environment berikut:

```bash
# PowerShell
$env:EXPO_PUBLIC_API_URL='http://localhost:5000/api'
npm run web
```

Jika tidak diset, aplikasi otomatis memakai host Expo dev server (`hostUri`) atau `localhost:5000`. Pastikan backend tetap berjalan di port 5000. Halaman yang sama (Home, Explore, Favorit, Kategori, Tentang, Detail Buku) dapat dipakai di browser.

> Saat memakai PGlite/PostgreSQL lokal untuk pengujian, set `DB_POOL_MAX=1` di `backend/.env` agar tidak terjadi `ECONNRESET` ketika Home memuat beberapa request secara paralel. Untuk Neon, biarkan nilai default (5).

---

## 9. Menguji API dengan Postman

1. Buka Postman → **Import** → pilih `postman/BookShelf.postman_collection.json`.
2. Pastikan collection variable `baseUrl` bernilai `http://localhost:5000/api`.
3. Jalankan backend terlebih dahulu.
4. Jalankan request berikut:

| No | Request | Method & URL | Body | Hasil yang diharapkan |
|---|---|---|---|---|
| 1 | Health Check | `GET {{baseUrl}}/health` | – | `200`, `data.database = "connected"` |
| 2 | Get All Books | `GET {{baseUrl}}/books` | – | `200`, 21 buku |
| 3 | Get Book Detail | `GET {{baseUrl}}/books/9` | – | `200`, detail Harry Potter |
| 4 | Search Books | `GET {{baseUrl}}/books/search?q=tolkien` | – | `200`, 1 buku |
| 5 | Books by Category | `GET {{baseUrl}}/books?category=3` | – | `200`, 3 buku Fantasy |
| 6 | Get Categories | `GET {{baseUrl}}/categories` | – | `200`, 8 kategori + `book_count` |
| 7 | Add Favorite | `POST {{baseUrl}}/favorites` | `{"book_id": 9}` | `201` (atau `200` jika sudah ada) |
| 8 | Get Favorites | `GET {{baseUrl}}/favorites` | – | `200`, daftar favorit |
| 9 | Delete Favorite | `DELETE {{baseUrl}}/favorites/9` | – | `200` |
| 10 | Create Book | `POST {{baseUrl}}/books` | lihat body di Postman | `201` |
| 11 | Update Book | `PUT {{baseUrl}}/books/1` | `{"rating": 4.8}` | `200` |
| 12 | Delete Book | `DELETE {{baseUrl}}/books/22` | – | `200` |

Contoh body **POST /api/books**:

```json
{
  "title": "Refactoring",
  "author": "Martin Fowler",
  "category_id": 6,
  "description": "Buku tentang teknik memperbaiki struktur kode tanpa mengubah perilakunya.",
  "cover_url": "https://covers.openlibrary.org/b/isbn/9780134757599-L.jpg?default=false",
  "publisher": "Addison-Wesley",
  "publication_year": 2018,
  "isbn": "9780134757599",
  "rating": 4.6,
  "pages": 448,
  "is_featured": false,
  "popularity": 75
}
```

Contoh body **POST /api/categories**:

```json
{
  "name": "Biography",
  "description": "Kisah hidup tokoh-tokoh inspiratif."
}
```

Contoh body **POST /api/favorites**:

```json
{
  "book_id": 9
}
```

Semua response memakai format konsisten:

```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": []
}
```

Error validasi menambahkan array `errors`:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Title is required.", "Author is required."]
}
```

Status HTTP yang dipakai: `200` sukses, `201` dibuat, `400` validasi salah, `404` tidak ditemukan, `409` duplikat, `503` database tidak tersedia.

---

## 10. Dokumentasi Endpoint

Base URL lokal: `http://localhost:5000/api`

### Books

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/books` | Seluruh buku. Mendukung `?category=`, `?q=`, `?featured=true`, `?sort=popular\|rating\|newest\|title`, `?limit=`, `?offset=` |
| GET | `/books/:id` | Detail buku + `category_name` + `is_favorite` |
| GET | `/books/search?q=keyword` | Cari berdasarkan judul atau penulis |
| GET | `/books?category=3` | Filter berdasarkan `category_id` |
| POST | `/books` | Tambah buku (validasi + cek kategori) |
| PUT | `/books/:id` | Ubah buku (partial update) |
| DELETE | `/books/:id` | Hapus buku |

### Categories

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/categories` | Semua kategori + `book_count` |
| GET | `/categories/:id` | Detail kategori + `book_count` |
| POST | `/categories` | Tambah kategori (nama unik) |

### Favorites

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/favorites` | Daftar favorit + detail buku |
| POST | `/favorites` | Body `{ "book_id": 9 }` |
| DELETE | `/favorites/:bookId` | Hapus favorit berdasarkan `book_id` |

### Health

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/health` | Status API + koneksi database |

Query sorting yang didukung: `popular`, `rating`, `newest`, `title` (default `title`). `limit` maksimal 100.

---

## 11. Struktur Database

### Tabel `categories`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PK | ID kategori |
| name | VARCHAR(100) UNIQUE | Nama kategori |
| description | TEXT | Deskripsi |
| created_at | TIMESTAMPTZ | Waktu dibuat |

### Tabel `books`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PK | ID buku |
| title | VARCHAR(255) | Judul |
| author | VARCHAR(255) | Penulis |
| category_id | INTEGER FK → categories.id | Relasi kategori (`ON DELETE RESTRICT`) |
| description | TEXT | Sinopsis |
| cover_url | TEXT | URL cover |
| publisher | VARCHAR(255) | Penerbit |
| publication_year | INTEGER | Tahun terbit |
| isbn | VARCHAR(20) UNIQUE | ISBN |
| rating | NUMERIC(2,1) | 0.0 – 5.0 |
| pages | INTEGER | Jumlah halaman (tambahan untuk detail) |
| is_featured | BOOLEAN | Penanda section Featured Books |
| popularity | INTEGER | Skor untuk sorting Popular Books |
| created_at | TIMESTAMPTZ | Waktu dibuat |
| updated_at | TIMESTAMPTZ | Waktu diubah |

Kolom tambahan (`pages`, `is_featured`, `popularity`, `updated_at`) ditambahkan agar halaman detail dan section Home memiliki data yang benar-benar berasal dari database, bukan hardcoded di frontend.

### Tabel `favorites`

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | SERIAL PK | ID favorit |
| book_id | INTEGER UNIQUE FK → books.id | Relasi buku (`ON DELETE CASCADE`) |
| created_at | TIMESTAMPTZ | Waktu ditambahkan |

Aplikasi ini menggunakan satu pengguna demo tanpa autentikasi, sehingga `book_id` dibuat unik. Jika nantinya ada multi-user, tambahkan `user_id` dan unique constraint `(user_id, book_id)`.

### Relasi

```text
categories (1) ─── (N) books (1) ─── (0..1) favorites
```

### Seed data

- 8 kategori: Fiction, Romance, Fantasy, Mystery, Science, Technology, History, Self Development.
- 21 buku dengan cover Open Library yang valid, rating, tahun, penerbit, ISBN, dan sinopsis berbahasa Indonesia.
- Favorit awalnya kosong agar fitur tambah/hapus dapat diuji.

---

## 12. Konfigurasi Environment

### `backend/.env`

| Variabel | Wajib | Contoh | Keterangan |
|---|---|---|---|
| `DATABASE_URL` | Ya | `postgresql://user:pass@host/db?sslmode=require` | Connection string Neon |
| `PORT` | Tidak | `5000` | Port server (default 5000) |
| `NODE_ENV` | Tidak | `development` | Mode server |
| `DATABASE_SSL` | Tidak | `true` | Neon wajib SSL; set `false` untuk PostgreSQL lokal |
| `DB_POOL_MAX` | Tidak | `5` | Maksimal koneksi pool. Set `1` untuk PGlite/PostgreSQL lokal saat pengujian |

### `app/.env` (opsional)

| Variabel | Wajib | Contoh | Keterangan |
|---|---|---|---|
| `EXPO_PUBLIC_API_URL` | Tidak | `http://192.168.1.10:5000/api` | Override base URL API |

**Jangan pernah** menaruh `DATABASE_URL` atau password database di folder `app/`. Frontend hanya boleh mengetahui URL API.

---

## 13. Alur Kerja Aplikasi

```text
Expo Go (HP)
   │
   ▼
React Native App
   │  Axios (app/src/services/api.js)
   ▼
Express.js REST API  →  Routes  →  Controllers  →  Models  →  pg Pool
   │
   ▼
PostgreSQL (Neon Database)
```

1. `FavoritesProvider` memuat `/api/favorites` sekali saat aplikasi dibuka.
2. Home memanggil 3 request paralel: featured, popular, recommended.
3. Explore memanggil `/api/books` dengan parameter pencarian/kategori (debounce 450 ms).
4. Menekan kartu buku membuka `BookDetail` dan mengambil `/api/books/:id`.
5. Menekan tombol favorit mengirim `POST`/`DELETE` ke backend, dengan optimistic update di UI.
6. Halaman Tentang dapat memanggil `/api/health` untuk memastikan API dan database siap.

---

## 14. Troubleshooting

| Masalah | Penyebab | Solusi |
|---|---|---|
| `Network Error` / `Tidak dapat terhubung ke server` | HP dan laptop beda jaringan, backend mati, atau IP salah | Pastikan Wi-Fi sama, backend berjalan, uji `http://IP:5000/api/health` dari browser HP |
| `Database connection failed` (503) | `DATABASE_URL` salah/kosong atau Neon tidak aktif | Periksa `backend/.env`, jalankan `npm run db:setup`, cek dashboard Neon |
| `relation "books" does not exist` | Schema belum dibuat | Jalankan `npm run db:setup` di folder backend |
| Aplikasi memakai `localhost` | Env manual salah | Hapus `app/.env` (agar auto-detect) atau isi IP LAN laptop yang benar |
| Expo Go tidak bisa membuka project | Versi Expo Go tidak mendukung SDK 58 | Update Expo Go dari Play Store |
| QR code terhubung tapi data kosong | Backend belum dijalankan | Jalankan `cd backend && npm run dev` |
| Port 5000 sudah dipakai | Ada proses lain | Ubah `PORT` di `backend/.env`, lalu set `EXPO_PUBLIC_API_URL` dengan port baru |
| Firewall memblokir HP | Windows Firewall | Izinkan Node.js pada Private network, atau buat inbound rule TCP port 5000 |
| Cover tidak muncul | Internet/Open Library lambat | Aplikasi otomatis menampilkan fallback gradient bertuliskan judul buku |
| `npm run db:setup` menolak jalan | `DATABASE_URL` masih placeholder | Ganti `USER:PASSWORD@HOST` dengan connection string Neon asli |

---

## 15. Mengubah Profil Pengembang

Buka `app/src/constants/appInfo.js` lalu ubah:

```js
developer: {
  name: 'Nama Mahasiswa',
  nim: 'NIM',
  group: 'Kelompok 17',
  course: 'Praktikum Pemrograman Perangkat Bergerak',
},
```

Data tersebut tampil di halaman **Tentang**. Versi aplikasi juga dapat diubah di file yang sama dan di `app/app.json`.

---

## 16. Upload ke GitHub

```bash
cd BookShelf
git init
git add .
git commit -m "BookShelf: React Native + REST API + PostgreSQL"
git branch -M main
git remote add origin https://github.com/USERNAME/BookShelf.git
git push -u origin main
```

Sebelum commit, pastikan:

```bash
git status
```

`backend/.env` dan `app/.env` **tidak boleh** muncul di daftar file yang akan di-commit. Keduanya sudah di-ignore. File `.env.example` tetap ikut agar orang lain tahu variabel yang dibutuhkan.

---

## 17. Catatan & Batasan

- Favorit memakai satu pengguna demo (tanpa login). Untuk multi-user, tambahkan tabel `users` dan kolom `user_id` pada `favorites`.
- Cover buku diambil dari Open Library dan memerlukan koneksi internet. Fallback gradient sudah disiapkan.
- Backend dan database harus aktif agar aplikasi menampilkan data. Tidak ada data katalog hardcoded di frontend sebagai pengganti API.
- Endpoint `POST/PUT/DELETE` tersedia untuk kebutuhan pengujian dan pengelolaan data; aplikasi mobile hanya memakai GET dan endpoint favorit.
- `npm run db:setup` bersifat **destruktif** untuk tiga tabel aplikasi (drop lalu create ulang).
- Mode Expo Go yang disarankan adalah **LAN**, karena backend berjalan di laptop.

---

## 18. Checklist Ketentuan Tugas Akhir

| Ketentuan | Status | Bukti |
|---|---|---|
| API/Web Service dibuat sendiri | ✅ | Folder `backend/`, 15 endpoint |
| Bottom Navigation Bar | ✅ | `app/src/navigation/TabNavigator.js`, 5 tab |
| Minimal 5 halaman | ✅ | Home, Explore, Favorites, Categories, About + Detail + CategoryBooks |
| Minimal 2 halaman dengan list data | ✅ | Home, Explore, Favorites, Categories, CategoryBooks |
| Item list bisa diklik ke detail | ✅ | Semua kartu/baris menuju `BookDetail` dengan `bookId` |
| Halaman Profile/About | ✅ | `AboutScreen.js` |
| Source code siap GitHub | ✅ | `.gitignore`, README, struktur `app/` + `backend/` + `database/` |
| Dapat dijalankan dengan Expo Go | ✅ | Expo SDK 58, panduan LAN + auto IP |
| Navigasi, API, database berfungsi | ✅ | API diuji end-to-end (25 skenario), bundle Expo berhasil |
| Data buku dari REST API | ✅ | `app/src/services/api.js`, tanpa katalog hardcoded |
| Persistensi favorit | ✅ | Tabel `favorites` + `/api/favorites` |
| Loading/error/empty/retry | ✅ | `StateViews.js` + `useApiData` |
| Search & filter kategori | ✅ | API `?q=` dan `?category=` |
| Cover fallback | ✅ | `BookCover.js` dengan gradient |
| Kredensial tidak di-commit | ✅ | `.env` di `.gitignore`, `.env.example` tersedia |

---

Dibuat untuk Tugas Akhir Praktikum Pemrograman Perangkat Bergerak · 2026
