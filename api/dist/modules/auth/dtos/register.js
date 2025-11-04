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
exports.RegisterReq = void 0;
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../../share");
const class_validator_1 = require("class-validator");
class RegisterReq {
    name;
    email;
    role;
    password;
    status;
}
exports.RegisterReq = RegisterReq;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Full name' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], RegisterReq.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'email@gmail.com' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], RegisterReq.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: share_1.Role,
        example: share_1.Role.STUDENT,
    }),
    (0, class_validator_1.IsEnum)(share_1.Role, { message: 'Role must be one of: teacher, student, admin' }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], RegisterReq.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'password' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], RegisterReq.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'confirmed' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], RegisterReq.prototype, "status", void 0);
//# sourceMappingURL=register.js.map