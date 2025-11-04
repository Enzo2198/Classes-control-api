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
exports.ExamResultEntity = void 0;
const typeorm_1 = require("typeorm");
const entities_1 = require("../base/entities");
const entities_2 = require("../user/entities");
const entities_3 = require("../exam/entities");
const entities_4 = require("../answer/entities");
let ExamResultEntity = class ExamResultEntity extends entities_1.BaseEntity {
    user_id;
    exam_id;
    status;
    device;
    number_of_correct_answer;
    score;
    user;
    exam;
    answers;
};
exports.ExamResultEntity = ExamResultEntity;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ExamResultEntity.prototype, "user_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ExamResultEntity.prototype, "exam_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ExamResultEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ExamResultEntity.prototype, "device", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], ExamResultEntity.prototype, "number_of_correct_answer", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'float',
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], ExamResultEntity.prototype, "score", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entities_2.UserEntity),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", entities_2.UserEntity)
], ExamResultEntity.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entities_3.ExamEntity),
    (0, typeorm_1.JoinColumn)({ name: 'exam_id' }),
    __metadata("design:type", entities_3.ExamEntity)
], ExamResultEntity.prototype, "exam", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => entities_4.AnswerEntity, answer => answer.exam_result),
    __metadata("design:type", Array)
], ExamResultEntity.prototype, "answers", void 0);
exports.ExamResultEntity = ExamResultEntity = __decorate([
    (0, typeorm_1.Entity)('exam_result')
], ExamResultEntity);
//# sourceMappingURL=entities.js.map