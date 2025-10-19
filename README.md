# Gemini Chat - ChatGPT Clone dengan Google Gemini API

Website chat AI modern yang mirip ChatGPT, menggunakan Google Gemini API.

## 🌟 Fitur

- 💬 Interface chat yang modern dan responsif
- 🎨 Design gelap yang nyaman di mata
- ⚡ Real-time streaming responses
- 📝 Support Markdown formatting
- 💾 Riwayat percakapan dalam sesi
- 🔒 API key tersimpan aman di browser
- 📱 Responsive design untuk mobile dan desktop

## 🚀 Cara Memulai

### 1. Install Dependencies

```bash
npm install
```

### 2. Dapatkan API Key Google Gemini

1. Kunjungi [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Login dengan akun Google Anda
3. Klik "Create API Key"
4. Copy API key yang dihasilkan

### 3. Setup Environment Variables

Buat file `.env` di root project:

```bash
VITE_GEMINI_API_KEY=your_api_key_here
```

Atau Anda bisa memasukkan API key langsung di aplikasi melalui tombol Pengaturan.

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## 📦 Build untuk Production

```bash
npm run build
```

File production akan tersimpan di folder `dist/`

## 🛠️ Teknologi yang Digunakan

- **React 18** - UI Framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Google Gemini API** - AI Model
- **Lucide React** - Icons
- **React Markdown** - Markdown rendering

## 🎯 Cara Menggunakan

1. Masukkan API Key Google Gemini (hanya sekali)
2. Ketik pertanyaan atau perintah Anda di input box
3. Tekan Enter atau klik tombol kirim
4. AI akan merespons pertanyaan Anda
5. Lanjutkan percakapan dengan konteks yang dipertahankan

## 🔐 Keamanan

- API key disimpan di browser (localStorage)
- Tidak ada data yang dikirim ke server selain Google Gemini
- Semua komunikasi melalui HTTPS

## 📝 Lisensi

MIT License - Bebas digunakan untuk proyek personal maupun komersial

## 🤝 Kontribusi

Kontribusi selalu diterima! Silakan buat Pull Request atau Issue untuk perbaikan dan fitur baru.

## ⚠️ Catatan Penting

- Google Gemini API memiliki rate limit gratis
- Pastikan API key Anda tidak dibagikan ke publik
- Jangan commit file `.env` ke repository

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat Issue di repository ini.

---

Dibuat dengan ❤️ menggunakan React dan Google Gemini API
