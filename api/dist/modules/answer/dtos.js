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
exports.UpdateAnswer = exports.CreateAnswer = void 0;
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../share");
const class_validator_1 = require("class-validator");
class CreateAnswer {
    question_id;
    answer;
    exam_result_id;
}
exports.CreateAnswer = CreateAnswer;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, share_1.ApiIntField)(),
    __metadata("design:type", Number)
], CreateAnswer.prototype, "question_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'A,B',
        default: ''
    }),
    (0, share_1.ApiStrFieldNullable)(),
    __metadata("design:type", String)
], CreateAnswer.prototype, "answer", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateAnswer.prototype, "exam_result_id", void 0);
class UpdateAnswer extends CreateAnswer {
    id;
    is_correct;
}
exports.UpdateAnswer = UpdateAnswer;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, share_1.ApiIntField)(),
    __metadata("design:type", Number)
], UpdateAnswer.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: [true, false],
        nullable: true,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsBoolean)({ each: true }),
    __metadata("design:type", Object)
], UpdateAnswer.prototype, "is_correct", void 0);
//# sourceMappingURL=dtos.js.map