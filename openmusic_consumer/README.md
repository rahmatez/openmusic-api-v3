# OpenMusic Consumer

Consumer service untuk OpenMusic API yang menangani export playlist melalui RabbitMQ message broker.

## Features

- ✅ RabbitMQ Message Consumer
- ✅ Playlist Export dengan Email
- ✅ PostgreSQL Database Integration
- ✅ Email Service dengan Nodemailer

## Prerequisites

- Node.js (LTS version)
- PostgreSQL Database
- RabbitMQ Server
- SMTP Email Service

## Installation

1. Install dependencies:

```bash
npm install
```

2. Setup environment variables:

```bash
cp .env.example .env
# Edit .env dengan konfigurasi yang sesuai
```

3. Pastikan database PostgreSQL sudah setup (gunakan migrations dari openmusic_api)

4. Pastikan RabbitMQ server sudah running

## Running the Consumer

Development mode:

```bash
npm run start:dev
```

Production mode:

```bash
npm start
```

## How it Works

1. Consumer mendengarkan queue `export:playlist` di RabbitMQ
2. Saat ada message, consumer akan:
   - Parse message untuk mendapatkan `playlistId` dan `targetEmail`
   - Query database untuk mendapatkan data playlist dan songs
   - Kirim email dengan attachment file JSON berisi data playlist
3. Consumer akan acknowledge message jika berhasil, atau nack jika error

## Environment Variables

- `PGUSER` - PostgreSQL username
- `PGHOST` - PostgreSQL host
- `PGPASSWORD` - PostgreSQL password
- `PGDATABASE` - PostgreSQL database name
- `PGPORT` - PostgreSQL port
- `RABBITMQ_SERVER` - RabbitMQ connection URL
- `SMTP_HOST` - SMTP server host
- `SMTP_PORT` - SMTP server port
- `SMTP_USER` - SMTP username
- `SMTP_PASSWORD` - SMTP password

## Project Structure

```
openmusic_consumer/
├── src/
│   ├── consumer.js          # Main consumer application
│   ├── services/
│   │   └── PlaylistsService.js  # Database service for playlists
│   └── utils/
│       └── MailSender.js    # Email utility
├── package.json
├── .env.example
└── README.md
```

## Dependencies

- `amqplib` - RabbitMQ client
- `nodemailer` - Email service
- `pg` - PostgreSQL client
- `dotenv` - Environment variables

## Integration with OpenMusic API

Consumer ini bekerja sama dengan `openmusic_api` melalui RabbitMQ:

1. API menerima request `POST /export/playlists/{id}`
2. API mengirim message ke queue `export:playlist`
3. Consumer memproses message dan mengirim email
4. User menerima email dengan attachment playlist.json
