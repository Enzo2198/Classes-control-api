"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const share = __importStar(require("../../share"));
const dtos_1 = require("./dtos");
const typeorm_transactional_1 = require("typeorm-transactional");
const guards_1 = require("../../guards");
const share_1 = require("../../share");
const rolesDecorator_1 = require("../../guards/rolesDecorator");
const rolesGuard_1 = require("../../guards/rolesGuard");
let ClassController = class ClassController {
    classService;
    constructor(classService) {
        this.classService = classService;
    }
    findAll() {
        return this.classService.find();
    }
    findOne(id) {
        return this.classService.findOne(id);
    }
    create(data) {
        return this.classService.createAndJoinClass(data);
    }
    update(id, data) {
        return this.classService.updateOne(Number(id), data);
    }
    delete(id) {
        return this.classService.softDelete(id);
    }
};
exports.ClassController = ClassController;
__decorate([
    (0, common_1.Get)(),
    (0, rolesDecorator_1.Roles)(share_1.Role.ADMIN, share_1.Role.TEACHER, share_1.Role.STUDENT),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ClassController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, rolesDecorator_1.Roles)(share_1.Role.ADMIN, share_1.Role.TEACHER, share_1.Role.STUDENT),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ClassController.prototype, "findOne", null);
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    (0, common_1.Post)(),
    (0, rolesDecorator_1.Roles)(share_1.Role.ADMIN, share_1.Role.TEACHER),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.ClassReq]),
    __metadata("design:returntype", void 0)
], ClassController.prototype, "create", null);
__decorate([
    (0, common_1.Put)('/:id'),
    (0, rolesDecorator_1.Roles)(share_1.Role.ADMIN, share_1.Role.TEACHER),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dtos_1.ClassReq]),
    __metadata("design:returntype", void 0)
], ClassController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('/:id'),
    (0, rolesDecorator_1.Roles)(share_1.Role.TEACHER, share_1.Role.ADMIN),
    (0, common_1.UseGuards)(rolesGuard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ClassController.prototype, "delete", null);
exports.ClassController = ClassController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('Classes'),
    (0, common_1.Controller)('/classes'),
    (0, common_1.UseGuards)(guards_1.AuthGuard),
    __param(0, (0, common_1.Inject)(share.ClassServiceToken)),
    __metadata("design:paramtypes", [Object])
], ClassController);
//# sourceMappingURL=controllers.js.map