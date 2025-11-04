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
exports.ExamGroupReq = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const share_1 = require("../../share");
class ExamGroupReq {
    name;
    class_id;
    start_time;
    await_time;
    is_once;
    is_save_local;
}
exports.ExamGroupReq = ExamGroupReq;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'test name' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], ExamGroupReq.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, share_1.ApiIntField)(),
    __metadata("design:type", Number)
], ExamGroupReq.prototype, "class_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2021-01-01' }),
    (0, class_validator_1.IsDate)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Date)
], ExamGroupReq.prototype, "start_time", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 300 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ExamGroupReq.prototype, "await_time", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ExamGroupReq.prototype, "is_once", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ExamGroupReq.prototype, "is_save_local", void 0);
//# sourceMappingURL=dtos.js.map