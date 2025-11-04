"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseService = void 0;
const common_1 = require("@nestjs/common");
class BaseService {
    repository;
    cls;
    constructor(repository, cls) {
        this.repository = repository;
        this.cls = cls;
    }
    getUserId() {
        const user = this.cls.get('user');
        return user ? user.id : null;
    }
    getUserRole() {
        const user = this.cls.get('user');
        return user ? user.role : null;
    }
    getPublicColumns() {
        const privateColumns = [
            'created_at',
            'created_by',
            'updated_at',
            'updated_by',
            'deleted_at',
            'deleted_by',
            'active',
        ];
        const columns = this.repository.metadata.columns.map((column) => column.propertyName);
        return columns.filter((column) => !privateColumns.includes(column));
    }
    getTableName() {
        return this.repository.metadata.tableName;
    }
    handleSelect() {
        return this.repository
            .createQueryBuilder(this.getTableName())
            .select(this.getPublicColumns());
    }
    handleFind(query, condition) {
        let index = 0;
        for (const [key, value] of Object.entries(condition)) {
            if (value === undefined || value === null)
                continue;
            const paramName = `param_${index++}`;
            if (Array.isArray(value)) {
                query = index === 1
                    ? query.where(`${query.alias}.${key} IN (:...${paramName})`, { [paramName]: value })
                    : query.andWhere(`${query.alias}.${key} IN (:...${paramName})`, { [paramName]: value });
                continue;
            }
            if (typeof value === 'string' && value.includes('%')) {
                query = index === 1
                    ? query.where(`${query.alias}.${key} LIKE :${paramName}`, { [paramName]: value })
                    : query.andWhere(`${query.alias}.${key} LIKE :${paramName}`, { [paramName]: value });
                continue;
            }
            query = index === 1
                ? query.where(`${query.alias}.${key} = :${paramName}`, { [paramName]: value })
                : query.andWhere(`${query.alias}.${key} = :${paramName}`, { [paramName]: value });
        }
        return query;
    }
    async find(condition = {}) {
        let query = this.handleFind(this.handleSelect(), { ...condition, active: true });
        return query.getRawMany();
    }
    async findOne(id) {
        const query = this.handleFind(this.handleSelect(), { id, active: true });
        const response = await query.getRawOne();
        if (!response) {
            throw new common_1.NotFoundException('Record not found');
        }
        return response;
    }
    async findOneBy(condition = {}) {
        let query = this.handleSelect();
        query = this.handleFind(query, { ...condition, active: true });
        const response = await query.getRawOne();
        if (!response)
            return null;
        return response;
    }
    async create(data) {
        const userId = this.getUserId();
        const dataWithUserId = { ...data, created_by: userId };
        const query = this.repository
            .createQueryBuilder(this.getTableName())
            .insert()
            .values(dataWithUserId)
            .returning(this.getPublicColumns());
        const response = await query.execute();
        if (!response ||
            !Array.isArray(response.raw) ||
            response.raw.length === 0) {
            throw new common_1.InternalServerErrorException('Failed to create new record');
        }
        return response.raw[0];
    }
    async updateOne(id, data) {
        const userId = this.getUserId();
        const dataWithUserId = { ...data, updated_by: userId };
        const query = this.repository
            .createQueryBuilder(this.getTableName())
            .update()
            .set(dataWithUserId)
            .where('id = :id and active = :active', { id, active: true })
            .returning(this.getPublicColumns());
        const response = await query.execute();
        if (!response ||
            !Array.isArray(response.raw) ||
            response.raw.length === 0) {
            throw new common_1.InternalServerErrorException('Failed to update record');
        }
        return response.raw[0];
    }
    async softDelete(id) {
        const entity = await this.repository
            .findOne({ where: { id, active: true } });
        if (!entity) {
            throw new common_1.NotFoundException('Record not found or has already been deleted');
        }
        const userId = this.getUserId();
        const now = new Date();
        entity.deleted_at = now;
        entity.deleted_by = userId;
        entity.active = false;
        entity.updated_at = now;
        entity.updated_by = userId;
        await this.repository.save(entity);
        return {
            msg: 'Successfully deleted',
        };
    }
}
exports.BaseService = BaseService;
//# sourceMappingURL=services.js.map