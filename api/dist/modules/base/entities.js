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
exports.BaseEntity = void 0;
const typeorm_1 = require("typeorm");
class BaseEntity {
    id;
    created_at;
    created_by;
    updated_at;
    updated_by;
    deleted_at;
    deleted_by;
    active;
}
exports.BaseEntity = BaseEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({
        type: 'bigint',
    }),
    __metadata("design:type", Number)
], BaseEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        name: 'created_at',
        type: 'timestamp',
    }),
    __metadata("design:type", Date)
], BaseEntity.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'created_by',
        type: 'bigint',
        nullable: true,
    }),
    __metadata("design:type", Object)
], BaseEntity.prototype, "created_by", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        name: 'updated_at',
        type: 'timestamp',
    }),
    __metadata("design:type", Date)
], BaseEntity.prototype, "updated_at", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'updated_by',
        type: 'bigint',
        nullable: true,
    }),
    __metadata("design:type", Object)
], BaseEntity.prototype, "updated_by", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({
        name: 'deleted_at',
        type: 'timestamp',
    }),
    __metadata("design:type", Date)
], BaseEntity.prototype, "deleted_at", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'deleted_by',
        type: 'bigint',
        nullable: true,
    }),
    __metadata("design:type", Object)
], BaseEntity.prototype, "deleted_by", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'boolean',
        default: true,
    }),
    __metadata("design:type", Boolean)
], BaseEntity.prototype, "active", void 0);
//# sourceMappingURL=entities.js.map