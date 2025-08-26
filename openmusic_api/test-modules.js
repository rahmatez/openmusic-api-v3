// Test script untuk memastikan semua modul dapat dimuat dengan benar
console.log("=== Testing OpenMusic API V3 Modules ===\n");

try {
  // Test loading exceptions
  console.log("✓ Loading exceptions...");
  const ClientError = require("./src/exceptions/ClientError");
  const InvariantError = require("./src/exceptions/InvariantError");
  const NotFoundError = require("./src/exceptions/NotFoundError");
  const AuthenticationError = require("./src/exceptions/AuthenticationError");
  const AuthorizationError = require("./src/exceptions/AuthorizationError");
  console.log("  ✓ All exception classes loaded");

  // Test loading utils
  console.log("\n✓ Loading utilities...");
  const TokenManager = require("./src/utils/TokenManager");
  const config = require("./src/utils/config");
  const MailSender = require("./src/utils/MailSender");
  console.log("  ✓ TokenManager loaded");
  console.log("  ✓ Config loaded");
  console.log("  ✓ MailSender loaded");

  // Test loading validators
  console.log("\n✓ Loading validators...");
  const AlbumsValidator = require("./src/validator/albums");
  const SongsValidator = require("./src/validator/songs");
  const UsersValidator = require("./src/validator/users");
  const AuthenticationsValidator = require("./src/validator/authentications");
  const PlaylistsValidator = require("./src/validator/playlists");
  const CollaborationsValidator = require("./src/validator/collaborations");
  const ExportsValidator = require("./src/validator/exports");
  console.log("  ✓ All validators loaded");

  // Test loading services
  console.log("\n✓ Loading services...");
  const AlbumsService = require("./src/services/AlbumsService");
  const SongsService = require("./src/services/SongsService");
  const UsersService = require("./src/services/UsersService");
  const AuthenticationsService = require("./src/services/AuthenticationsService");
  const PlaylistsService = require("./src/services/PlaylistsService");
  const CollaborationsService = require("./src/services/CollaborationsService");
  const PlaylistSongActivitiesService = require("./src/services/PlaylistSongActivitiesService");
  const UserAlbumLikesService = require("./src/services/UserAlbumLikesService");
  const CacheService = require("./src/services/CacheService");
  const StorageService = require("./src/services/StorageService");
  const ProducerService = require("./src/services/ProducerService");
  console.log("  ✓ All services loaded");

  // Test loading API modules
  console.log("\n✓ Loading API modules...");
  const albums = require("./src/api/albums");
  const songs = require("./src/api/songs");
  const users = require("./src/api/users");
  const authentications = require("./src/api/authentications");
  const playlists = require("./src/api/playlists");
  const collaborations = require("./src/api/collaborations");
  const _exports = require("./src/api/exports");
  console.log("  ✓ All API modules loaded");

  console.log("\n🎉 All modules loaded successfully!");

  console.log("\n📋 OpenMusic API V3 Features:");
  console.log("✅ V1 & V2 Features Maintained");
  console.log("✅ File Upload (Album Covers)");
  console.log("✅ Album Likes System");
  console.log("✅ Redis Caching");
  console.log("✅ RabbitMQ Message Broker");
  console.log("✅ Email Export (Nodemailer)");

  console.log("\n📋 Next steps:");
  console.log("1. Setup PostgreSQL database");
  console.log("2. Setup Redis server");
  console.log("3. Setup RabbitMQ server");
  console.log("4. Configure .env file with SMTP settings");
  console.log("5. Run migrations: npm run migrate:up");
  console.log("6. Start server: npm start");
  console.log("7. Start consumer: node src/consumer.js");
} catch (error) {
  console.error("❌ Error loading modules:", error.message);
  console.error("\n🔧 Check your code for syntax errors.");
  process.exit(1);
}
