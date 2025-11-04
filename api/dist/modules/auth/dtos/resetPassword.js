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
exports.ResetPasswordReq = void 0;
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../../share");
class ResetPasswordReq {
    code;
    newPassword;
}
exports.ResetPasswordReq = ResetPasswordReq;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], ResetPasswordReq.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'NewPassword!' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], ResetPasswordReq.prototype, "newPassword", void 0);
//# sourceMappingURL=resetPassword.js.map