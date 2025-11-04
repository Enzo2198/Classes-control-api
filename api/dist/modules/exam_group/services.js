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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamGroupService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const nestjs_cls_1 = require("nestjs-cls");
const services_1 = require("../base/services");
const share_1 = require("../../share");
let ExamGroupService = class ExamGroupService extends services_1.BaseService {
    cls;
    repository;
    constructor(cls, repository) {
        super(repository, cls);
        this.cls = cls;
        this.repository = repository;
    }
    getPublicColumns() {
        return super.getPublicColumns().concat(['created_at']);
    }
};
exports.ExamGroupService = ExamGroupService;
exports.ExamGroupService = ExamGroupService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(share_1.ExamGroupEntityRepository)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        typeorm_1.Repository])
], ExamGroupService);
//# sourceMappingURL=services.js.map