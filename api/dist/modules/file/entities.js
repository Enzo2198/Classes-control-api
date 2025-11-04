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
exports.FileEntity = void 0;
const typeorm_1 = require("typeorm");
const entities_1 = require("../base/entities");
const entities_2 = require("../user/entities");
const entities_3 = require("../exam/entities");
let FileEntity = class FileEntity extends entities_1.BaseEntity {
    public_id;
    url;
    viewable_url;
    original_name;
    file_type;
    size;
    user;
    exam;
};
exports.FileEntity = FileEntity;
__decorate([
    (0, typeorm_1.Column)({
        name: 'public_id',
        unique: true,
    }),
    __metadata("design:type", String)
], FileEntity.prototype, "public_id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        unique: true
    }),
    __metadata("design:type", String)
], FileEntity.prototype, "url", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'viewable_url',
        nullable: true,
    }),
    __metadata("design:type", String)
], FileEntity.prototype, "viewable_url", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'original_name'
    }),
    __metadata("design:type", String)
], FileEntity.prototype, "original_name", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'file_type',
        type: 'varchar',
        length: 50
    }),
    __metadata("design:type", String)
], FileEntity.prototype, "file_type", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], FileEntity.prototype, "size", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => entities_2.UserEntity, user => user.file),
    __metadata("design:type", entities_2.UserEntity)
], FileEntity.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => entities_3.ExamEntity, exam => exam.file),
    __metadata("design:type", entities_3.ExamEntity)
], FileEntity.prototype, "exam", void 0);
exports.FileEntity = FileEntity = __decorate([
    (0, typeorm_1.Entity)('file')
], FileEntity);
//# sourceMappingURL=entities.js.map