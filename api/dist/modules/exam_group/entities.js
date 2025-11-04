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
exports.ExamGroupEntity = void 0;
const typeorm_1 = require("typeorm");
const entities_1 = require("../class/entities");
const entities_2 = require("../base/entities");
let ExamGroupEntity = class ExamGroupEntity extends entities_2.BaseEntity {
    name;
    class_id;
    start_time;
    await_time;
    is_once;
    is_save_local;
    class;
};
exports.ExamGroupEntity = ExamGroupEntity;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ExamGroupEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ExamGroupEntity.prototype, "class_id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'timestamp',
    }),
    __metadata("design:type", Date)
], ExamGroupEntity.prototype, "start_time", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ExamGroupEntity.prototype, "await_time", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Boolean)
], ExamGroupEntity.prototype, "is_once", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Boolean)
], ExamGroupEntity.prototype, "is_save_local", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => entities_1.ClassEntity),
    (0, typeorm_1.JoinColumn)({ name: 'class_id' }),
    __metadata("design:type", entities_1.ClassEntity)
], ExamGroupEntity.prototype, "class", void 0);
exports.ExamGroupEntity = ExamGroupEntity = __decorate([
    (0, typeorm_1.Entity)('exam_group')
], ExamGroupEntity);
//# sourceMappingURL=entities.js.map