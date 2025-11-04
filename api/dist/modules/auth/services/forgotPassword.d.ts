import type { MailServiceI, UserServiceI } from "@/share";
import { ForgotPasswordReq } from "@/modules/auth/dtos/forgotPassword";
import { UserEntity } from "@/modules/user/entities";
import { Repository } from "typeorm";
import { PasswordResetTokenEntity } from "@/modules/password_reset_token/entities";
import { ResetPasswordReq } from "@/modules/auth/dtos/resetPassword";
export declare class ForgotPasswordService {
    private readonly passwordResetTokenRepository;
    private readonly mailService;
    private readonly userService;
    private readonly userRepository;
    private readonly logger;
    constructor(passwordResetTokenRepository: Repository<PasswordResetTokenEntity>, mailService: MailServiceI, userService: UserServiceI, userRepository: Repository<UserEntity>);
    private generateVerificationCode;
    forgotPassword(data: ForgotPasswordReq): Promise<{
        msg: string;
    }>;
    resetPassword(data: ResetPasswordReq): Promise<{
        msg: string;
    }>;
}
