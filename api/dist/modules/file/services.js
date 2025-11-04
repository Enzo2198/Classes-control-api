"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileService = void 0;
const common_1 = require("@nestjs/common");
const services_1 = require("../base/services");
const share_1 = require("../../share");
const nestjs_cls_1 = require("nestjs-cls");
const services_2 = require("../cloudinary/services");
const typeorm_1 = require("typeorm");
let FileService = class FileService extends services_1.BaseService {
    cls;
    cloudinaryService;
    repository;
    constructor(cls, cloudinaryService, repository) {
        super(repository, cls);
        this.cls = cls;
        this.cloudinaryService = cloudinaryService;
        this.repository = repository;
    }
    getFileTypeFromMimeType(mimeType) {
        const mimeToExtension = {
            'application/pdf': 'pdf',
            'application/msword': 'doc',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
            'application/vnd.ms-excel': 'xls',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
            'text/plain': 'txt'
        };
        return mimeToExtension[mimeType] || 'unknown';
    }
    async uploadAndCreateFile(file) {
        try {
            const cloudinaryResponse = await this.cloudinaryService.uploadFile(file);
            let fileType;
            if (cloudinaryResponse.format) {
                fileType = cloudinaryResponse.format;
            }
            else {
                fileType = this.getFileTypeFromMimeType(file.mimetype);
            }
            const createFileDto = {
                public_id: cloudinaryResponse.public_id,
                url: cloudinaryResponse.secure_url,
                original_name: file.originalname,
                file_type: fileType,
                size: cloudinaryResponse.bytes,
            };
            const savedFile = await this.create(createFileDto);
            const viewableUrl = this.generateViewableUrl(savedFile.id, savedFile.file_type, savedFile.url);
            return await this.updateOne(savedFile.id, { viewable_url: viewableUrl });
        }
        catch (error) {
            console.error('Error in uploadAndCreateFile:', error);
            throw new Error(`Failed to upload and create file: ${error.message}`);
        }
    }
    generateViewableUrl(fileId, fileType, originalUrl) {
        if (fileType === 'pdf') {
            return `${process.env.API_BASE_URL || 'http://localhost:4000'}/pdf-viewer/${fileId}`;
        }
        return originalUrl;
    }
};
exports.FileService = FileService;
exports.FileService = FileService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(share_1.FileEntityRepository)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        services_2.CloudinaryService,
        typeorm_1.Repository])
], FileService);
//# sourceMappingURL=services.js.map