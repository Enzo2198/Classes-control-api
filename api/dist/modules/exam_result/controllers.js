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
exports.ExamResultController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const guards_1 = require("../../guards");
const share_1 = require("../../share");
const dtos_1 = require("./dtos");
const rolesDecorator_1 = require("../../guards/rolesDecorator");
const rolesGuard_1 = require("../../guards/rolesGuard");
let ExamResultController = class ExamResultController {
    examResultService;
    constructor(examResultService) {
        this.examResultService = examResultService;
    }
    findAll(userId, examGroupId) {
        return this.examResultService.findAndFilter(userId, examGroupId);
    }
    create(data) {
        return this.examResultService.create(data);
    }
    findOne(id) {
        return this.examResultService.findOne(id);
    }
    updateOne(id, data) {
        return this.examResultService.updateOne(id, data);
    }
};
exports.ExamResultController = ExamResultController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiQuery)({ name: 'student_id', required: true, type: Number, description: 'student ID' }),
    (0, swagger_1.ApiQuery)({ name: 'exam_group_id', required: true, type: Number, description: 'exam group ID' }),
    __param(0, (0, common_1.Query)('student_id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('exam_group_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ExamResultController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.CreateExamResult]),
    __metadata("design:returntype", void 0)
], ExamResultController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExamResultController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dtos_1.UpdateExamResult]),
    __metadata("design:returntype", void 0)
], ExamResultController.prototype, "updateOne", null);
exports.ExamResultController = ExamResultController = __decorate([
    (0, swagger_1.ApiTags)('Exam Results'),
    (0, common_1.Controller)('exam_results'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(guards_1.AuthGuard),
    __param(0, (0, common_1.Inject)(share_1.ExamResultServiceToken)),
    __metadata("design:paramtypes", [Object])
], ExamResultController);
//# sourceMappingURL=controllers.js.map