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
exports.ExamEntity = void 0;
const typeorm_1 = require("typeorm");
const entities_1 = require("../base/entities");
const entities_2 = require("../file/entities");
const entities_3 = require("../exam_group/entities");
let ExamEntity = class ExamEntity extends entities_1.BaseEntity {
    exam_group_id;
    name;
    code;
    description;
    number_of_question;
    total_time;
    file_id;
    file;
    examGroup;
};
exports.ExamEntity = ExamEntity;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ExamEntity.prototype, "exam_group_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ExamEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ExamEntity.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ExamEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ExamEntity.prototype, "number_of_question", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ExamEntity.prototype, "total_time", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Object)
], ExamEntity.prototype, "file_id", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => entities_2.FileEntity, file => file.exam),
    (0, typeorm_1.JoinColumn)({ name: 'file_id' }),
    __metadata("design:type", entities_2.FileEntity)
], ExamEntity.prototype, "file", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entities_3.ExamGroupEntity),
    (0, typeorm_1.JoinColumn)({ name: 'exam_group_id' }),
    __metadata("design:type", entities_3.ExamGroupEntity)
], ExamEntity.prototype, "examGroup", void 0);
exports.ExamEntity = ExamEntity = __decorate([
    (0, typeorm_1.Entity)('exam')
], ExamEntity);
//# sourceMappingURL=entities.js.map