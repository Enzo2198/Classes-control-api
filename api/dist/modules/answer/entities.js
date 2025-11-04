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
exports.AnswerEntity = void 0;
const typeorm_1 = require("typeorm");
const entities_1 = require("../base/entities");
const entities_2 = require("../exam_result/entities");
const entities_3 = require("../question_exam/entities");
let AnswerEntity = class AnswerEntity extends entities_1.BaseEntity {
    exam_result_id;
    question_exam_id;
    answer;
    exam_result;
    question_exam;
    is_correct;
};
exports.AnswerEntity = AnswerEntity;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AnswerEntity.prototype, "exam_result_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], AnswerEntity.prototype, "question_exam_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], AnswerEntity.prototype, "answer", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entities_2.ExamResultEntity),
    (0, typeorm_1.JoinColumn)({ name: 'exam_result_id' }),
    __metadata("design:type", entities_2.ExamResultEntity)
], AnswerEntity.prototype, "exam_result", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entities_3.QuestionExamEntity),
    (0, typeorm_1.JoinColumn)({ name: 'question_exam_id' }),
    __metadata("design:type", entities_3.QuestionExamEntity)
], AnswerEntity.prototype, "question_exam", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'boolean',
        array: true,
        nullable: true,
        default: null
    }),
    __metadata("design:type", Object)
], AnswerEntity.prototype, "is_correct", void 0);
exports.AnswerEntity = AnswerEntity = __decorate([
    (0, typeorm_1.Entity)('answer')
], AnswerEntity);
//# sourceMappingURL=entities.js.map