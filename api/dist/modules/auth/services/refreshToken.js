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
exports.RefreshTokenService = void 0;
const common_1 = require("@nestjs/common");
const share_1 = require("../../../share");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
let RefreshTokenService = class RefreshTokenService {
    jwtService;
    configService;
    userService;
    constructor(jwtService, configService, userService) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.userService = userService;
    }
    async refreshToken(data) {
        const { refreshToken } = data;
        try {
            const payload = await this.jwtService.verifyAsync(refreshToken, {
                secret: this.configService.get('JWT_REFRESH_SECRET'),
            });
            const user = await this.userService.findOne(payload.sub);
            if (!user) {
                throw new common_1.HttpException('User not found', common_1.HttpStatus.UNAUTHORIZED);
            }
            const newPayloadData = {
                name: user.name,
                email: user.email,
                role: user.role,
                avatar_info: user?.avatar_info ?? null,
            };
            const newPayload = { sub: user.id, ...newPayloadData };
            const [newAccessToken, newRefreshToken] = await Promise.all([
                this.jwtService.signAsync(newPayload, {
                    secret: this.configService.get('JWT_ACCESS_SECRET'),
                    expiresIn: '10m'
                }),
                this.jwtService.signAsync(newPayload, {
                    secret: this.configService.get('JWT_REFRESH_SECRET'),
                    expiresIn: '1d'
                })
            ]);
            return {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
            };
        }
        catch (error) {
            throw new common_1.HttpException('Invalid or expired refresh token', common_1.HttpStatus.UNAUTHORIZED);
        }
    }
};
exports.RefreshTokenService = RefreshTokenService;
exports.RefreshTokenService = RefreshTokenService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(share_1.UserServiceToken)),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService, Object])
], RefreshTokenService);
//# sourceMappingURL=refreshToken.js.map