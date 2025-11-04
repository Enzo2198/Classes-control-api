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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateExamResult = exports.CreateExamResult = void 0;
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../share");
const dtos_1 = require("../answer/dtos");
const class_validator_1 = require("class-validator");
class ExamResultBase {
    exam_id;
    user_id;
    status;
    device;
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, share_1.ApiIntField)(),
    __metadata("design:type", Number)
], ExamResultBase.prototype, "exam_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, share_1.ApiIntField)(),
    __metadata("design:type", Number)
], ExamResultBase.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'completed' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], ExamResultBase.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'desktop' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], ExamResultBase.prototype, "device", void 0);
class CreateExamResult extends ExamResultBase {
    questions;
}
exports.CreateExamResult = CreateExamResult;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [dtos_1.CreateAnswer] }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    __metadata("design:type", Array)
], CreateExamResult.prototype, "questions", void 0);
class UpdateExamResult extends ExamResultBase {
    questions;
}
exports.UpdateExamResult = UpdateExamResult;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [dtos_1.UpdateAnswer] }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    __metadata("design:type", Array)
], UpdateExamResult.prototype, "questions", void 0);
//# sourceMappingURL=dtos.js.map