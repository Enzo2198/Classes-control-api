"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiIntField = ApiIntField;
exports.ApiIntFieldNullable = ApiIntFieldNullable;
exports.ApiStrField = ApiStrField;
exports.ApiStrFieldNullable = ApiStrFieldNullable;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
function ApiIntField() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiProperty)({ type: 'number', example: 1 }), (0, class_validator_1.IsNumber)(), (0, class_validator_1.IsNotEmpty)());
}
function ApiIntFieldNullable() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiProperty)({ type: 'number', example: 1, nullable: true }), (0, class_validator_1.IsNumber)());
}
function ApiStrField() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiProperty)({ type: 'string', example: 'string' }), (0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)());
}
function ApiStrFieldNullable() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiProperty)({ type: 'string', example: 'string', nullable: true }), (0, class_validator_1.IsString)());
}
//# sourceMappingURL=decorators.js.map