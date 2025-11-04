"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const controllers_1 = require("./controllers");
const module_1 = require("../user/module");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const register_1 = require("./services/register");
const login_1 = require("./services/login");
const auth_1 = require("./services/auth");
const share_1 = require("../../share");
const refreshToken_1 = require("./services/refreshToken");
const module_2 = require("../../mail/module");
const module_3 = require("../password_reset_token/module");
const forgotPassword_1 = require("./services/forgotPassword");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            (0, common_1.forwardRef)(() => module_1.UserModule),
            module_2.MailModule,
            module_3.PasswordResetTokenModule,
            jwt_1.JwtModule.registerAsync({
                global: true,
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    secret: configService.get('JWT_ACCESS_SECRET'),
                    signOptions: { expiresIn: '10m' }
                }),
                inject: [config_1.ConfigService],
            })
        ],
        controllers: [controllers_1.AuthController],
        providers: [
            {
                provide: share_1.AuthServiceToken,
                useClass: auth_1.AuthService,
            },
            login_1.LoginService,
            register_1.RegisterService,
            refreshToken_1.RefreshTokenService,
            forgotPassword_1.ForgotPasswordService,
        ],
        exports: [jwt_1.JwtModule, share_1.AuthServiceToken],
    })
], AuthModule);
//# sourceMappingURL=module.js.map