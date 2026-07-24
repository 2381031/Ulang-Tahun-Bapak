# Selamat Ulang Tahun untuk Bapak

Kisah Dokumenter Sinematik Ulang Tahun Ayah

## Tech Stack

- **Backend:** NestJS (port 3000)
- **Frontend:** React + Vite + Tailwind CSS

## Cara Menjalankan

```bash
# Install semua dependencies
npm run install:all

# Build client
npm run build

# Jalankan server (serves API + static client)
npm run dev
```

Buka http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/hero | Data hero banner |
| GET | /api/episodes | Semua episode |
| GET | /api/episodes/:id | Detail episode |
| GET | /api/photos | Foto kenangan |
| GET | /api/quotes | Kutipan Ayah |
| GET | /api/wishes | Daftar ucapan |
| POST | /api/wishes | Kirim ucapan baru |

## Struktur

```
├── client/          # React frontend
│   └── src/
│       ├── pages/       # Home, Player, Kenangan
│       ├── components/  # Hero, Sidebar, EpisodeCard
│       └── context/     # App state (confetti, watched)
├── server/          # NestJS backend
│   └── src/
│       └── birthday/    # Birthday module (controller, service)
└── package.json     # Root scripts
```
