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
exports.InvitationService = void 0;
const common_1 = require("@nestjs/common");
const share_1 = require("../../share");
const typeorm_transactional_1 = require("typeorm-transactional");
let InvitationService = class InvitationService {
    userClassService;
    classService;
    userService;
    constructor(userClassService, classService, userService) {
        this.userClassService = userClassService;
        this.classService = classService;
        this.userService = userService;
    }
    async invite(invitation) {
        const theClassUser = await this.userClassService.findOneBy({
            class_id: invitation.class_id,
            user_id: invitation.user_id,
        });
        if (theClassUser)
            throw new common_1.HttpException('User already exists', common_1.HttpStatus.BAD_REQUEST);
        const theClass = await this.findClassDirectly(invitation.class_id);
        if (!theClass) {
            throw new common_1.HttpException('Class not found', common_1.HttpStatus.NOT_FOUND);
        }
        const theUser = await this.userService.findOne(invitation.user_id);
        if (!theUser)
            throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
        const passcode = theClass.code;
        if (passcode === invitation.code) {
            await this.userClassService.create({
                class_id: invitation.class_id,
                user_id: invitation.user_id,
            });
            return { msg: 'User successfully add to the class!' };
        }
        else {
            throw new common_1.HttpException('Invalid passcode', common_1.HttpStatus.BAD_REQUEST);
        }
    }
    async findClassDirectly(classId) {
        const repository = this.classService['repository'];
        if (!repository) {
            throw new common_1.HttpException('Service configuration error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return await repository.findOne({
            where: {
                id: classId,
                active: true
            },
            select: ['id', 'name', 'code']
        });
    }
};
exports.InvitationService = InvitationService;
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InvitationService.prototype, "invite", null);
exports.InvitationService = InvitationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(share_1.UserClassServiceToken)),
    __param(1, (0, common_1.Inject)(share_1.ClassServiceToken)),
    __param(2, (0, common_1.Inject)(share_1.UserServiceToken)),
    __metadata("design:paramtypes", [Object, Object, Object])
], InvitationService);
//# sourceMappingURL=services.js.map