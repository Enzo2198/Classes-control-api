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
exports.ClassReq = void 0;
const share_1 = require("../../share");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class ClassReq {
    name;
    code;
}
exports.ClassReq = ClassReq;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'name' }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], ClassReq.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123456' }),
    (0, share_1.ApiStrField)(),
    (0, class_validator_1.MinLength)(6),
    __metadata("design:type", String)
], ClassReq.prototype, "code", void 0);
//# sourceMappingURL=dtos.js.map