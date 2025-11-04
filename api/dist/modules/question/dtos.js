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
exports.UpdateQuestion = exports.CreateQuestion = void 0;
const question_1 = require("../../share/type/question");
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../share");
const class_validator_1 = require("class-validator");
class CreateQuestion {
    index;
    type;
    correct_answer;
    question;
}
exports.CreateQuestion = CreateQuestion;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0 }),
    (0, share_1.ApiIntField)(),
    __metadata("design:type", Number)
], CreateQuestion.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'multiple-choice',
        enum: question_1.QuestionType
    }),
    (0, class_validator_1.IsEnum)(question_1.QuestionType, { message: 'type must be: single-choice, multiple-choice, long-response' }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateQuestion.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'A,B' }),
    (0, share_1.ApiStrFieldNullable)(),
    __metadata("design:type", String)
], CreateQuestion.prototype, "correct_answer", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '', nullable: true, required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateQuestion.prototype, "question", void 0);
class UpdateQuestion extends CreateQuestion {
    id;
}
exports.UpdateQuestion = UpdateQuestion;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, nullable: true, required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateQuestion.prototype, "id", void 0);
//# sourceMappingURL=dtos.js.map