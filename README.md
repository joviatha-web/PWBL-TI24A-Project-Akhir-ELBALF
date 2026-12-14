# Kuliner Bandar Lampung

Aplikasi aggregator kuliner dan reservasi meja berbasis Express.

## Menjalankan aplikasi

1. Pastikan Node.js sudah terpasang.
2. Dari folder proyek, pasang dependency:

   ```bash
   npm install
   ```

3. Buat tabel database SQLite dan isi data venue bawaan:

   ```bash
   npm run db:setup
   ```

   Perintah ini membuat `dev.db` di folder proyek dan mengimpor venue dari
   `src/config/data/venues.json`. Seed dapat dijalankan kembali tanpa membuat
   data venue duplikat.

4. Jalankan server:

   ```bash
   npm start
   ```

5. Buka [http://localhost:3000](http://localhost:3000).

Server menggunakan port `3000` secara default. Port dapat diubah dengan mengatur variabel lingkungan `PORT`.

## API

- `GET /api/venues` — daftar tempat kuliner dan rekomendasi area.
- `GET /api/venues/:id` — detail tempat kuliner.
- `GET /api/reservations` — daftar reservasi tersimpan.
- `POST /api/reservations` — membuat reservasi meja.

Venue dan reservasi disimpan menggunakan Prisma ORM di SQLite. Reservasi tetap
tersimpan setelah server dimulai ulang.
