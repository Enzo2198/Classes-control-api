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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const services_1 = require("../base/services");
const share_1 = require("../../share");
const nestjs_cls_1 = require("nestjs-cls");
const config_1 = require("@nestjs/config");
const bcrypt = __importStar(require("bcrypt"));
let UserService = class UserService extends services_1.BaseService {
    repository;
    cls;
    configService;
    constructor(repository, cls, configService) {
        super(repository, cls);
        this.repository = repository;
        this.cls = cls;
        this.configService = configService;
    }
    getPublicColumns() {
        return super.getPublicColumns().filter((column) => !['password', 'avatar', 'id'].includes(column));
    }
    handleSelect() {
        return this.repository
            .createQueryBuilder('user')
            .select('user.id AS id')
            .addSelect(this.getPublicColumns())
            .addSelect(`
            CASE WHEN user_file.id IS NULL THEN NULL
                 ELSE json_build_object('id', user_file.id, 'url', user_file.url)
            END as avatar_info
        `)
            .leftJoin('user.file', 'user_file');
    }
    async findUserByEmailWithPassword(email) {
        const query = this.handleSelect();
        const response = await query
            .addSelect('user.password', 'password')
            .where('user.email = :email AND user.active = :active', { email, active: true })
            .getRawOne();
        return response ?? null;
    }
    async findUserByIdWithPassword(id) {
        const response = await this.handleSelect()
            .addSelect('user.password AS password')
            .where('user.id = :id and user.active = :active', { id: id, active: true })
            .getRawOne();
        if (!response)
            return null;
        return response;
    }
    async changePassword(data) {
        const userId = this.getUserId();
        if (!userId)
            throw new common_1.UnauthorizedException('Unauthorized');
        const user = await this.findUserByIdWithPassword(userId);
        if (!user)
            throw new common_1.InternalServerErrorException('Internal server error');
        const { old_password, new_password } = data;
        const isPasswordMatching = await bcrypt.compare(old_password, user.password);
        if (!isPasswordMatching)
            throw new common_1.BadRequestException('Password is incorrect');
        if (old_password === new_password)
            throw new common_1.BadRequestException('New password cannot be the same as the old password');
        const saltRounds = this.configService.get('BCRYPT_SALT_ROUNDS');
        if (!saltRounds)
            throw new common_1.InternalServerErrorException('Not found salt rounds in config');
        const hashedPassword = await bcrypt.hash(new_password, Number(saltRounds));
        await this.repository.update({ id: userId }, { password: hashedPassword });
        return { msg: 'Successfully changed password' };
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(share_1.UserEntityRepository)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        nestjs_cls_1.ClsService,
        config_1.ConfigService])
], UserService);
//# sourceMappingURL=services.js.map