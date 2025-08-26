# OpenMusic API

OpenMusic API with advanced features including message broker, file upload, album likes, and caching.

## 🎯 Features

### ✅ Kriteria Wajib (5 Kriteria)

1. **Ekspor Lagu Pada Playlist**

   - POST /export/playlists/{playlistId}
   - RabbitMQ message broker integration
   - Email export using nodemailer
   - JSON playlist data export

2. **Mengunggah Sampul Album**

   - POST /albums/{id}/covers (file upload)
   - Support image files (max 512KB)
   - Local storage implementation
   - Album cover URL in database

3. **Menyukai Album**

   - POST /albums/{id}/likes (like album)
   - DELETE /albums/{id}/likes (unlike album)
   - GET /albums/{id}/likes (get likes count)
   - Authentication required

4. **Server-Side Cache**

   - Redis cache for album likes
   - 30 minutes cache duration
   - Cache invalidation on like changes
   - X-Data-Source header for cache hits

5. **Pertahankan Fitur V1 & V2**
   - All V1 & V2 functionality maintained
   - Albums & Songs CRUD
   - User authentication
   - Playlists & Collaborations

## 📦 Tech Stack

- **Runtime**: Node.js
- **Framework**: Hapi.js
- **Database**: PostgreSQL
- **Authentication**: JWT
- **Cache**: Redis
- **Message Broker**: RabbitMQ
- **Email**: Nodemailer
- **File Upload**: @hapi/inert
- **Validation**: Joi
- **Password**: bcrypt

## 🚀 Installation

1. **Clone repository**

   ```bash
   git clone <repository>
   cd openmusic-api-v3
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Setup services**
   - PostgreSQL database
   - Redis server
   - RabbitMQ server
5. **Database setup**
   ```bash
   npm run migrate:up
   # or use setup.sql for manual setup
   ```

## ⚙️ Environment Variables

```env
# App Configuration
HOST=localhost
PORT=5000

# Database
PGUSER=developer
PGHOST=localhost
PGPASSWORD=supersecretpassword
PGDATABASE=openmusicv3
PGPORT=5432

# JWT
ACCESS_TOKEN_KEY=your-access-token-key
REFRESH_TOKEN_KEY=your-refresh-token-key
ACCESS_TOKEN_AGE=1800

# Redis
REDIS_SERVER=localhost

# RabbitMQ
RABBITMQ_SERVER=amqp://localhost

# SMTP (for email export)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# AWS S3 (optional)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_BUCKET_NAME=openmusic-app
AWS_REGION=ap-southeast-1
```

## 🏃‍♂️ Running the Application

1. **Start the API server**

   ```bash
   npm start
   # or for development
   npm run start:dev
   ```

**Note**: The consumer service for playlist export is in a separate project called `openmusic_consumer`. Make sure to run both API and Consumer services for full functionality.

## 📋 API Endpoints

### Public Endpoints

- `GET /albums/{id}` - Get album details with cover URL
- `GET /albums/{id}/likes` - Get album likes count
- `GET /songs` - Get songs with search
- `GET /songs/{id}` - Get song details
- `POST /users` - User registration
- `POST /authentications` - Login
- `PUT /authentications` - Refresh token
- `DELETE /authentications` - Logout

### Protected Endpoints (JWT Required)

- `POST /albums/{id}/likes` - Like album
- `DELETE /albums/{id}/likes` - Unlike album
- `POST /albums/{id}/covers` - Upload album cover
- `POST /export/playlists/{playlistId}` - Export playlist
- `GET /playlists` - Get user playlists
- `POST /playlists` - Create playlist
- `DELETE /playlists/{id}` - Delete playlist
- `GET /playlists/{id}/songs` - Get playlist songs
- `POST /playlists/{id}/songs` - Add song to playlist
- `DELETE /playlists/{id}/songs` - Remove song from playlist
- `GET /playlists/{id}/activities` - Get playlist activities
- `POST /collaborations` - Add collaborator
- `DELETE /collaborations` - Remove collaborator

## 🎯 V3 Criteria Compliance

### ✅ Kriteria 1: Ekspor Lagu Pada Playlist

- **POST** `/export/playlists/{playlistId}`
- Request body: `{ "targetEmail": "user@example.com" }`
- RabbitMQ message broker implementation
- Nodemailer email service
- JSON export format
- Owner-only access

### ✅ Kriteria 2: Mengunggah Sampul Album

- **POST** `/albums/{id}/covers`
- Multipart form data: `{ "cover": file }`
- Image MIME types only
- Max file size: 512KB
- Local storage in `/upload/images/`
- Cover URL stored in database

### ✅ Kriteria 3: Menyukai Album

- **POST** `/albums/{id}/likes` - Like album (auth required)
- **DELETE** `/albums/{id}/likes` - Unlike album (auth required)
- **GET** `/albums/{id}/likes` - Get likes count (public)
- One like per user per album
- Proper error handling

### ✅ Kriteria 4: Server-Side Cache

- Redis cache for album likes endpoint
- 30 minutes (1800 seconds) cache duration
- `X-Data-Source: "cache"` header for cached responses
- Cache invalidation on like/unlike actions
- Fallback to database on cache miss

### ✅ Kriteria 5: Pertahankan Fitur V1 & V2

- All V1 CRUD operations maintained
- All V2 authentication & authorization
- Playlist management & collaborations
- Activity tracking
- Foreign key relationships
- Data validation with Joi
- Comprehensive error handling

## 📁 Project Structure

```
openmusic-api-v3/
├── src/
│   ├── api/
│   │   ├── albums/           # Albums API with upload & likes
│   │   ├── songs/            # Songs API (V1)
│   │   ├── users/            # Users API (V2)
│   │   ├── authentications/  # Auth API (V2)
│   │   ├── playlists/        # Playlists API (V2)
│   │   ├── collaborations/   # Collaborations API (V2)
│   │   ├── exports/          # Export API (V3)
│   │   └── uploads/images/   # Uploaded album covers
│   ├── exceptions/           # Custom error classes
│   ├── services/             # Business logic services
│   ├── utils/                # Utilities (config, TokenManager, MailSender)
│   ├── validator/            # Input validation schemas
│   └── server.js             # Main server file
├── migrations/               # Database migrations
├── package.json
├── .env.example
└── README.md
```

## 🧪 Testing

1. **Module testing**

   ```bash
   npm test
   ```

2. **API testing**
   - Use provided Postman collection
   - Test endpoints in sequence
   - Verify all V1, V2, and V3 features

## 📨 Message Broker Flow

1. User requests playlist export via API
2. API validates ownership and sends message to RabbitMQ queue
3. Message contains playlistId and targetEmail
4. Consumer service (separate project) processes the export
5. Consumer fetches playlist data and sends email
6. User receives playlist data via email

**Note**: The consumer service runs as a separate Node.js application.

## 💾 Cache Strategy

- **Cache Key**: `album_likes:{albumId}`
- **TTL**: 1800 seconds (30 minutes)
- **Invalidation**: On POST/DELETE like operations
- **Fallback**: Database query if cache miss
- **Header**: `X-Data-Source: "cache"` for cached responses

## 🔐 Security Features

- JWT access & refresh tokens
- Password hashing with bcrypt
- File upload validation (MIME type & size)
- Input validation with Joi
- SQL injection prevention
- Owner-based authorization
- Collaborator access control

## 🎵 Sample Usage

### Upload Album Cover

```bash
curl -X POST http://localhost:5000/albums/album-1/covers \
  -F "cover=@album-cover.jpg" \
  -H "Content-Type: multipart/form-data"
```

### Like Album

```bash
curl -X POST http://localhost:5000/albums/album-1/likes \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Export Playlist

```bash
curl -X POST http://localhost:5000/export/playlists/playlist-1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"targetEmail": "user@example.com"}'
```

## 📝 Development Notes

- Uses auto-bind for handler method binding
- Centralized error handling with onPreResponse
- Environment-based configuration management
- Modular service architecture
- Proper separation of concerns
- Comprehensive input validation

## 🎯 Submission Ready

✅ All 5 mandatory criteria implemented  
✅ All V1 & V2 features maintained  
✅ Comprehensive documentation  
✅ Clean, modular code structure  
✅ Proper error handling  
✅ Environment configuration  
✅ Database migrations  
✅ Testing utilities

**Status: Ready for Dicoding submission** 🚀
