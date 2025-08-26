const autoBind = require("auto-bind");
const config = require("../../utils/config");

class AlbumsHandler {
  constructor(
    service,
    storageService,
    validator,
    userAlbumLikesService,
    cacheService
  ) {
    this._service = service;
    this._storageService = storageService;
    this._validator = validator;
    this._userAlbumLikesService = userAlbumLikesService;
    this._cacheService = cacheService;

    autoBind(this);
  }

  async postAlbumHandler(request, h) {
    this._validator.validateAlbumPayload(request.payload);
    const { name, year } = request.payload;

    const albumId = await this._service.addAlbum({ name, year });

    const response = h.response({
      status: "success",
      message: "Album berhasil ditambahkan",
      data: {
        albumId,
      },
    });
    response.code(201);
    return response;
  }

  async getAlbumByIdHandler(request) {
    const { id } = request.params;
    const album = await this._service.getAlbumById(id);

    return {
      status: "success",
      data: {
        album,
      },
    };
  }

  async putAlbumByIdHandler(request) {
    this._validator.validateAlbumPayload(request.payload);
    const { id } = request.params;

    await this._service.editAlbumById(id, request.payload);

    return {
      status: "success",
      message: "Album berhasil diperbarui",
    };
  }

  async deleteAlbumByIdHandler(request) {
    const { id } = request.params;
    await this._service.deleteAlbumById(id);

    return {
      status: "success",
      message: "Album berhasil dihapus",
    };
  }

  async postUploadImageHandler(request, h) {
    const { cover } = request.payload;
    const { id } = request.params;

    this._validator.validateImageHeaders(cover.hapi.headers);

    // Validate file size (max 512000 bytes)
    if (cover._data.length > 512000) {
      const response = h.response({
        status: "fail",
        message: "Ukuran file terlalu besar. Maksimal 512KB",
      });
      response.code(413);
      return response;
    }

    const filename = await this._storageService.writeFile(cover, cover.hapi);
    const coverUrl = `http://${config.app.host}:${config.app.port}/upload/images/${filename}`;

    await this._service.editAlbumCoverById(id, coverUrl);

    const response = h.response({
      status: "success",
      message: "Sampul berhasil diunggah",
    });
    response.code(201);
    return response;
  }

  async postAlbumLikeHandler(request, h) {
    const { id: albumId } = request.params;
    const { userId } = request.auth.credentials;

    // Verify album exists
    await this._service.verifyAlbumExists(albumId);

    await this._userAlbumLikesService.addAlbumLike(userId, albumId);

    // Delete cache
    await this._cacheService.delete(`album_likes:${albumId}`);

    const response = h.response({
      status: "success",
      message: "Album berhasil disukai",
    });
    response.code(201);
    return response;
  }

  async deleteAlbumLikeHandler(request) {
    const { id: albumId } = request.params;
    const { userId } = request.auth.credentials;

    await this._userAlbumLikesService.deleteAlbumLike(userId, albumId);

    // Delete cache
    await this._cacheService.delete(`album_likes:${albumId}`);

    return {
      status: "success",
      message: "Album batal disukai",
    };
  }

  async getAlbumLikesHandler(request, h) {
    const { id: albumId } = request.params;

    try {
      // Try to get from cache first
      const result = await this._cacheService.get(`album_likes:${albumId}`);
      const likes = JSON.parse(result);

      const response = h.response({
        status: "success",
        data: {
          likes,
        },
      });
      response.header("X-Data-Source", "cache");
      return response;
    } catch (error) {
      // If cache miss, get from database
      const likes = await this._userAlbumLikesService.getAlbumLikes(albumId);

      // Set cache for 30 minutes (1800 seconds)
      await this._cacheService.set(
        `album_likes:${albumId}`,
        JSON.stringify(likes),
        1800
      );

      return {
        status: "success",
        data: {
          likes,
        },
      };
    }
  }
}

module.exports = AlbumsHandler;
