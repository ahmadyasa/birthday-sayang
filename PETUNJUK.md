# Panduan Kustomisasi Web Ulang Tahun Romantis ✨

Web ini dirancang khusus dengan gaya **Modern, Elegan, dan Romantis**.

---

## 📁 Cara Mengganti Foto, Video, dan Musik

Semua file media disimpan di dalam folder `public/`:

### 1. Mengganti Musik Romantis 🎵
* Simpan file lagu kesukaan pacar kamu dengan format `.mp3`.
* Beri nama: `soundtrack.mp3`
* Pindahkan file tersebut ke folder: `public/music/soundtrack.mp3`

### 2. Mengganti Video Latar Belakang 🎥
* Simpan file video estetik (senja, ombak, atau video momen kalian) dengan format `.mp4`.
* Beri nama: `bg.mp4`
* Pindahkan file tersebut ke folder: `public/video/bg.mp4`
* *(Catatan: Jika belum ada video, latar belakang akan otomatis menampilkan efek langit malam dan taburan bintang emas yang sangat estetik).*

### 3. Mengganti Foto di Galeri Kenangan 📸
* Masuk ke file: `src/components/pages/GalleryView.jsx`
* Kamu bisa mengganti URL foto dengan link foto kamu sendiri atau file lokal yang disimpan di `public/images/`.

### 4. Mengubah Kata-Kata & Surat Cinta 💌
* **Nama & Ucapan Utama:** Buka `src/components/pages/HomeView.jsx`
* **Cerita Perjalanan (Timeline):** Buka `src/components/pages/StoryView.jsx`
* **Surat Rahasia:** Buka `src/components/pages/LetterView.jsx`

---

## 🚀 Cara Menjalankan di Komputer (Preview Lokal)

```bash
npm run dev
```
Buka browser di alamat: `http://localhost:5173`

---

## 🌐 Cara Deploy ke Vercel (Gratis 100%)

Lihat panduan lengkap deploy di chat!
