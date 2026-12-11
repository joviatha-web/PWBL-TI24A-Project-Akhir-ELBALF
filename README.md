# Kuliner Bandar Lampung

Aplikasi aggregator kuliner dan reservasi meja berbasis Express.

## Menjalankan aplikasi

1. Pastikan Node.js sudah terpasang.
2. Dari folder proyek, pasang dependency:

   ```bash
   npm install
   ```

3. Jalankan server:

   ```bash
   npm start
   ```

4. Buka [http://localhost:3000](http://localhost:3000).

Server menggunakan port `3000` secara default. Port dapat diubah dengan mengatur variabel lingkungan `PORT`.

## API

- `GET /api/venues` — daftar tempat kuliner dan rekomendasi area.
- `GET /api/venues/:id` — detail tempat kuliner.
- `GET /api/reservations` — daftar reservasi selama server berjalan.
- `POST /api/reservations` — membuat reservasi meja.
