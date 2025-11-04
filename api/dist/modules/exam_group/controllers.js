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
exports.ExamGroupController = void 0;
const common_1 = require("@nestjs/common");
const dtos_1 = require("./dtos");
const swagger_1 = require("@nestjs/swagger");
const guards_1 = require("../../guards");
const share_1 = require("../../share");
const rolesDecorator_1 = require("../../guards/rolesDecorator");
const rolesGuard_1 = require("../../guards/rolesGuard");
let ExamGroupController = class ExamGroupController {
    examGroupService;
    constructor(examGroupService) {
        this.examGroupService = examGroupService;
    }
    findAll(classId) {
        if (classId) {
            return this.examGroupService.find({ class_id: classId });
        }
        return this.examGroupService.find();
    }
    findOne(id) {
        return this.examGroupService.findOne(id);
    }
    create(data) {
        return this.examGroupService.create(data);
    }
    updateOne(id, data) {
        return this.examGroupService.updateOne(id, data);
    }
    softDelete(id) {
        return this.examGroupService.softDelete(id);
    }
};
exports.ExamGroupController = ExamGroupController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiQuery)({
        name: 'class_id',
        required: false,
        type: Number,
    }),
    __param(0, (0, common_1.Query)('class_id', share_1.OptionalParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExamGroupController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExamGroupController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.ExamGroupReq]),
    __metadata("design:returntype", void 0)
], ExamGroupController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dtos_1.ExamGroupReq]),
    __metadata("design:returntype", void 0)
], ExamGroupController.prototype, "updateOne", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExamGroupController.prototype, "softDelete", null);
exports.ExamGroupController = ExamGroupController = __decorate([
    (0, swagger_1.ApiTags)('Exam Groups'),
    (0, common_1.Controller)('exam_groups'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(guards_1.AuthGuard),
    __param(0, (0, common_1.Inject)(share_1.ExamGroupServiceToken)),
    __metadata("design:paramtypes", [Object])
], ExamGroupController);
//# sourceMappingURL=controllers.js.map