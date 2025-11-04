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
exports.FileReq = void 0;
const swagger_1 = require("@nestjs/swagger");
const share_1 = require("../../share");
class FileReq {
    public_id;
    url;
    original_name;
    file_type;
    size;
}
exports.FileReq = FileReq;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "file_123" }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], FileReq.prototype, "public_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "https://res.cloudinary.com/..." }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], FileReq.prototype, "url", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "file.jpg" }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], FileReq.prototype, "original_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "image/jpeg" }),
    (0, share_1.ApiStrField)(),
    __metadata("design:type", String)
], FileReq.prototype, "file_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2113123 }),
    (0, share_1.ApiIntField)(),
    __metadata("design:type", Number)
], FileReq.prototype, "size", void 0);
//# sourceMappingURL=dtos.js.map