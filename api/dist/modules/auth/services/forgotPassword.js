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
exports.ForgotPasswordService = void 0;
const common_1 = require("@nestjs/common");
const share_1 = require("../../../share");
const typeorm_1 = require("typeorm");
const auth_1 = require("./auth");
const bcrypt_1 = require("bcrypt");
let ForgotPasswordService = class ForgotPasswordService {
    passwordResetTokenRepository;
    mailService;
    userService;
    userRepository;
    logger = new common_1.Logger(auth_1.AuthService.name);
    constructor(passwordResetTokenRepository, mailService, userService, userRepository) {
        this.passwordResetTokenRepository = passwordResetTokenRepository;
        this.mailService = mailService;
        this.userService = userService;
        this.userRepository = userRepository;
    }
    generateVerificationCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
    async forgotPassword(data) {
        const { email } = data;
        const primaryResponse = { msg: 'If your email exists, a code has been sent.' };
        const user = await this.userService.findOneBy({ email });
        if (!user) {
            throw new common_1.NotFoundException('Email not registered');
        }
        await this.passwordResetTokenRepository.update({ userId: user.id, isUsed: false }, { isUsed: true });
        const code = this.generateVerificationCode();
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
        await this.passwordResetTokenRepository.save({
            userId: user.id,
            token: code,
            expiresAt
        });
        try {
            await this.mailService.sendMail({
                to: [user.email],
                subject: 'Request to change password',
                html: `
          <h1>Request to change password</h1>
          <h3>Hello ${user.name},</h3>
          <p>We received your request to change your password.</p>
          <p>Your verification code is:</p>
          <h2 style="letter-spacing:3px;">${code}</h2>
          <p>This code will expire in 15 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
        `,
            });
            this.logger.log(`Password reset email sent to ${user.email}`);
        }
        catch (error) {
            this.logger.error(`Failed to send reset email to ${user.email}`, error);
        }
        return primaryResponse;
    }
    async resetPassword(data) {
        const { code: code, newPassword } = data;
        const codeRecord = await this.passwordResetTokenRepository.findOne({
            where: { token: code, isUsed: false }
        });
        if (!codeRecord)
            throw new common_1.HttpException('Invalid or expired token', common_1.HttpStatus.BAD_REQUEST);
        if (codeRecord.expiresAt < new Date()) {
            this.logger.warn(`Code expired for userId=${codeRecord.userId}`);
            throw new common_1.HttpException('Verification code expired', common_1.HttpStatus.BAD_REQUEST);
        }
        const user = await this.userRepository.findOne({
            where: { id: codeRecord.userId }
        });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const hashedPassword = await (0, bcrypt_1.hash)(newPassword, 10);
        await this.userRepository.update(user.id, { password: hashedPassword });
        codeRecord.isUsed = true;
        await this.passwordResetTokenRepository.save(codeRecord);
        this.logger.log(`Password successfully reset for userId=${user.email}`);
        return { msg: 'Password reset successfully' };
    }
};
exports.ForgotPasswordService = ForgotPasswordService;
exports.ForgotPasswordService = ForgotPasswordService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(share_1.PasswordResetTokenRepository)),
    __param(1, (0, common_1.Inject)(share_1.MailServiceToken)),
    __param(2, (0, common_1.Inject)(share_1.UserServiceToken)),
    __param(3, (0, common_1.Inject)(share_1.UserEntityRepository)),
    __metadata("design:paramtypes", [typeorm_1.Repository, Object, Object, typeorm_1.Repository])
], ForgotPasswordService);
//# sourceMappingURL=forgotPassword.js.map