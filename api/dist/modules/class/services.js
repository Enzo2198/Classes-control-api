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
exports.ClassService = void 0;
const services_1 = require("../base/services");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const share_1 = require("../../share");
const entities_1 = require("../user_class/entities");
const entities_2 = require("../user/entities");
const services_2 = require("../user_class/services");
const nestjs_cls_1 = require("nestjs-cls");
const typeorm_transactional_1 = require("typeorm-transactional");
let ClassService = class ClassService extends services_1.BaseService {
    cls;
    repository;
    userClassService;
    constructor(cls, repository, userClassService) {
        super(repository, cls);
        this.cls = cls;
        this.repository = repository;
        this.userClassService = userClassService;
    }
    handleSelect() {
        return this.repository
            .createQueryBuilder('class')
            .select([
            'class.id::int as id',
            'class.name as name',
            'class.code as code',
            `coalesce(
            json_agg(
                json_build_object(
                    'id', "user".id,
                    'name', "user".name,
                    'role', "user".role,
                    'email', "user".email
                )
            ) filter (where "user".role = 'teacher'),
         '[]') as teachers, 
            
         coalesce(
            json_agg(
                json_build_object(
                    'id', "user".id,
                    'name', "user".name,
                    'role', "user".role,
                    'email', "user".email
                )
            ) filter (where "user".role = 'student'),
         '[]') as students
        `
        ])
            .innerJoin(entities_1.UserClassEntity, 'user_class', 'user_class.class_id = class.id and user_class.active')
            .innerJoin(entities_2.UserEntity, 'user', '"user".id = user_class.user_id and "user".active')
            .groupBy('class.id, class.name, class.code');
    }
    async find(condition = {}) {
        const curUserId = this.getUserId();
        const userRole = this.getUserRole();
        if (!curUserId || !userRole)
            throw new common_1.HttpException('Something went wrong', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        let query = this.handleSelect();
        query = this.handleFind(query, { ...condition, active: true });
        if (userRole !== share_1.Role.ADMIN) {
            query = query.andWhere(qb => {
                const subQuery = qb.subQuery()
                    .select('user_class_2.class_id')
                    .from(entities_1.UserClassEntity, 'user_class_2')
                    .where('user_class_2.user_id = :user_id', { user_id: curUserId });
                return 'class.id in ' + subQuery.getQuery();
            });
        }
        return await query.getRawMany();
    }
    async findOne(id) {
        const response = await this.find({ id });
        if (!response || !Array.isArray(response) || response.length === 0)
            throw new common_1.HttpException('Class not found', common_1.HttpStatus.NOT_FOUND);
        return response[0];
    }
    async createAndJoinClass(classReq) {
        const creatorId = this.getUserId();
        const newClass = await this.create(classReq);
        if (!creatorId || !newClass)
            throw new common_1.HttpException('Something went wrong', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        await this.userClassService.create({
            class_id: newClass.id,
            user_id: creatorId
        });
        const { id, name, code } = newClass;
        return { id, name, code };
    }
    async updateOne(id, classReq) {
        const userId = this.getUserId();
        const userRole = this.getUserRole();
        if (!userId || !userRole)
            throw new common_1.HttpException('Something went wrong', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        const classToUpdate = await this.findOne(id);
        return await super.updateOne(id, classReq);
    }
    async softDelete(id) {
        const userId = this.getUserId();
        const userRole = this.getUserRole();
        if (!userId || !userRole)
            throw new common_1.HttpException('Something went wrong', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        const classToDelete = await this.findOne(id);
        return await super.softDelete(id);
    }
};
exports.ClassService = ClassService;
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClassService.prototype, "createAndJoinClass", null);
exports.ClassService = ClassService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(share_1.ClassEntityRepository)),
    __param(2, (0, common_1.Inject)(share_1.UserClassServiceToken)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        typeorm_1.Repository,
        services_2.UserClassService])
], ClassService);
//# sourceMappingURL=services.js.map