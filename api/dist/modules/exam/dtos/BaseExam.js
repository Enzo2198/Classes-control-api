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
exports.BaseExam = void 0;
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../../share");
const class_transformer_1 = require("class-transformer");
class BaseExam {
    exam_group_id;
    name;
    code;
    number_of_question;
    total_time;
    description;
}
exports.BaseExam = BaseExam;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, share_1.ApiIntField)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], BaseExam.prototype, "exam_group_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'name' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], BaseExam.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123456' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], BaseExam.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10 }),
    (0, share_1.ApiIntField)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], BaseExam.prototype, "number_of_question", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 900 }),
    (0, share_1.ApiIntField)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], BaseExam.prototype, "total_time", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'description' }),
    (0, share_1.ApiStrFieldNullable)(),
    __metadata("design:type", String)
], BaseExam.prototype, "description", void 0);
//# sourceMappingURL=BaseExam.js.map