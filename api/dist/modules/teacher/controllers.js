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
exports.TeacherController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const dtos_1 = require("./dtos");
const share_1 = require("../../share");
const rolesDecorator_1 = require("../../guards/rolesDecorator");
const guards_1 = require("../../guards");
const rolesGuard_1 = require("../../guards/rolesGuard");
const platform_express_1 = require("@nestjs/platform-express");
let TeacherController = class TeacherController {
    teacherService;
    fileService;
    constructor(teacherService, fileService) {
        this.teacherService = teacherService;
        this.fileService = fileService;
    }
    FindAll() {
        return this.teacherService.find();
    }
    findOne(id) {
        return this.teacherService.findOne(id);
    }
    async updateOne(id, data, file) {
        let avatarId = undefined;
        if (file) {
            const avatarFile = await this.fileService.uploadAndCreateFile(file);
            avatarId = avatarFile.id;
        }
        const updateData = { ...data };
        if (avatarId) {
            updateData['avatar'] = avatarId;
        }
        return this.teacherService.updateOne(id, updateData);
    }
    delete(id) {
        return this.teacherService.softDelete(id);
    }
};
exports.TeacherController = TeacherController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TeacherController.prototype, "FindAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TeacherController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('avatar')),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        description: 'Update information and avatar',
        type: dtos_1.TeacherReqWithAvatar
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)(new common_1.ParseFilePipe({
        validators: [
            new common_1.MaxFileSizeValidator({ maxSize: 1024 * 1024 * 10 }),
            new share_1.MultiFileType({
                fileTypes: ['image/png', 'image/jpeg', 'image/gif'],
            }),
        ],
        fileIsRequired: false,
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dtos_1.TeacherReq, Object]),
    __metadata("design:returntype", Promise)
], TeacherController.prototype, "updateOne", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], TeacherController.prototype, "delete", null);
exports.TeacherController = TeacherController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('Teachers'),
    (0, common_1.Controller)('/teachers'),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, common_1.UseGuards)(guards_1.AuthGuard, rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Inject)(share_1.TeacherServiceToken)),
    __param(1, (0, common_1.Inject)(share_1.FileServiceToken)),
    __metadata("design:paramtypes", [Object, Object])
], TeacherController);
//# sourceMappingURL=controllers.js.map