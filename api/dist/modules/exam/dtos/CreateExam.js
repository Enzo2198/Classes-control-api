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
exports.CreateExamWithFile = exports.CreateExam = void 0;
const dtos_1 = require("../../question/dtos");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const BaseExam_1 = require("./BaseExam");
const common_1 = require("@nestjs/common");
class CreateExam extends BaseExam_1.BaseExam {
    questions;
}
exports.CreateExam = CreateExam;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [dtos_1.CreateQuestion] }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Transform)(({ value }) => {
        let parsedValue;
        if (typeof value === "string") {
            try {
                parsedValue = JSON.parse(value);
            }
            catch {
                throw new common_1.BadRequestException('Invalid JSON for questions field');
            }
        }
        else {
            parsedValue = value;
        }
        if (!Array.isArray(parsedValue))
            return parsedValue;
        return parsedValue.map(obj => (0, class_transformer_1.plainToInstance)(dtos_1.CreateQuestion, obj));
    }),
    __metadata("design:type", Array)
], CreateExam.prototype, "questions", void 0);
class CreateExamWithFile extends CreateExam {
    examFile;
}
exports.CreateExamWithFile = CreateExamWithFile;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: 'string',
        format: 'binary',
        required: true,
    }),
    __metadata("design:type", Object)
], CreateExamWithFile.prototype, "examFile", void 0);
//# sourceMappingURL=CreateExam.js.map