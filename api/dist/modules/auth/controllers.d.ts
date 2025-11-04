import { RegisterReq } from "@/modules/auth/dtos/register";
import type { AuthServiceI } from "@/share";
import { LoginReq } from "@/modules/auth/dtos/login";
import { RefreshTokenReq } from "./dtos/refreshToken";
import { ForgotPasswordReq } from "./dtos/forgotPassword";
import { ResetPasswordReq } from "@/modules/auth/dtos/resetPassword";
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthServiceI);
    register(registerReq: RegisterReq): Promise<{
        msg: string;
    }>;
    login(loginReq: LoginReq): Promise<import("@/share").LoginResI>;
    refreshToken(refreshTokenReq: RefreshTokenReq): Promise<import("@/share").LoginResI>;
    forgotPassword(forgotPasswordReq: ForgotPasswordReq): Promise<{
        msg: string;
    }>;
    resetPassword(resetPasswordReq: ResetPasswordReq): Promise<{
        msg: string;
    }>;
}
