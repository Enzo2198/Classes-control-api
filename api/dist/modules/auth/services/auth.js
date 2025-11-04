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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const register_1 = require("./register");
const login_1 = require("./login");
const refreshToken_1 = require("./refreshToken");
const forgotPassword_1 = require("./forgotPassword");
let AuthService = class AuthService {
    registerService;
    loginService;
    refreshTokenService;
    forgotPasswordService;
    constructor(registerService, loginService, refreshTokenService, forgotPasswordService) {
        this.registerService = registerService;
        this.loginService = loginService;
        this.refreshTokenService = refreshTokenService;
        this.forgotPasswordService = forgotPasswordService;
    }
    register(data) {
        return this.registerService.register(data);
    }
    login(data) {
        return this.loginService.login(data);
    }
    refreshToken(data) {
        return this.refreshTokenService.refreshToken(data);
    }
    forgotPassword(data) {
        return this.forgotPasswordService.forgotPassword(data);
    }
    resetPassword(data) {
        return this.forgotPasswordService.resetPassword(data);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)((0, common_1.forwardRef)(() => register_1.RegisterService))),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => login_1.LoginService))),
    __param(2, (0, common_1.Inject)((0, common_1.forwardRef)(() => refreshToken_1.RefreshTokenService))),
    __param(3, (0, common_1.Inject)((0, common_1.forwardRef)(() => forgotPassword_1.ForgotPasswordService))),
    __metadata("design:paramtypes", [register_1.RegisterService,
        login_1.LoginService,
        refreshToken_1.RefreshTokenService,
        forgotPassword_1.ForgotPasswordService])
], AuthService);
//# sourceMappingURL=auth.js.map