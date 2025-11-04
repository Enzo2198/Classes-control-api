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
exports.ExamController = void 0;
const guards_1 = require("../../guards");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../share");
const interceptor_1 = require("./interceptor");
const dtos_1 = require("./dtos");
const rolesDecorator_1 = require("../../guards/rolesDecorator");
const typeorm_transactional_1 = require("typeorm-transactional");
const platform_express_1 = require("@nestjs/platform-express");
const rolesGuard_1 = require("../../guards/rolesGuard");
let ExamController = class ExamController {
    examService;
    fileService;
    constructor(examService, fileService) {
        this.examService = examService;
        this.fileService = fileService;
    }
    findAll(examGroupId) {
        if (examGroupId && examGroupId > 0) {
            return this.examService.find({ exam_group_id: examGroupId });
        }
        return this.examService.find();
    }
    findOne(id) {
        return this.examService.findOne(id);
    }
    async create(data, file) {
        const examFile = await this.fileService.uploadAndCreateFile(file);
        const createData = { ...data };
        if (examFile.id) {
            createData['file_id'] = examFile.id;
        }
        return this.examService.create(createData);
    }
    async updateOne(id, data, file) {
        let fileId = undefined;
        if (file) {
            const examFile = await this.fileService.uploadAndCreateFile(file);
            fileId = examFile.id;
        }
        const { questions, ...updateData } = data;
        if (fileId) {
            updateData['file_id'] = fileId;
        }
        return this.examService.updateOne(id, updateData);
    }
    softDelete(id) {
        return this.examService.softDelete(id);
    }
};
exports.ExamController = ExamController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseInterceptors)(interceptor_1.ExamInterceptor),
    (0, swagger_1.ApiQuery)({
        name: 'exam_group_id',
        required: false,
        type: Number
    }),
    __param(0, (0, common_1.Query)('exam_group_id', share_1.OptionalParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseInterceptors)(interceptor_1.ExamInterceptor),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({
        description: 'Create exam with file and questions',
        type: dtos_1.CreateExamWithFile
    }),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, typeorm_transactional_1.Transactional)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('examFile')),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)(new common_1.ParseFilePipe({
        validators: [
            new common_1.MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }),
            new share_1.MultiFileType({
                fileTypes: ['image/png', 'image/jpeg', 'image/gif', 'application/pdf'],
            }),
        ],
        fileIsRequired: true,
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.CreateExam, Object]),
    __metadata("design:returntype", Promise)
], ExamController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, swagger_1.ApiBody)({ type: dtos_1.UpdateExamWithFile }),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, typeorm_transactional_1.Transactional)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('examFile')),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)(new common_1.ParseFilePipe({
        validators: [
            new common_1.MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }),
            new share_1.MultiFileType({
                fileTypes: ['image/png', 'image/jpeg', 'image/gif', 'application/pdf'],
            }),
        ],
        fileIsRequired: false,
    }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dtos_1.UpdateExam, Object]),
    __metadata("design:returntype", Promise)
], ExamController.prototype, "updateOne", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExamController.prototype, "softDelete", null);
exports.ExamController = ExamController = __decorate([
    (0, swagger_1.ApiTags)('Exams'),
    (0, common_1.Controller)('exams'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(guards_1.AuthGuard, rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Inject)(share_1.ExamServiceToken)),
    __param(1, (0, common_1.Inject)(share_1.FileServiceToken)),
    __metadata("design:paramtypes", [Object, Object])
], ExamController);
//# sourceMappingURL=controllers.js.map