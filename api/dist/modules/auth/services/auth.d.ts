import type { AuthServiceI, LoginReqI, RegisterReqI } from "@/share";
import { RegisterService } from "./register";
import { LoginService } from "./login";
import { RefreshTokenService } from "@/modules/auth/services/refreshToken";
import { RefreshTokenReq } from "../dtos/refreshToken";
import { ForgotPasswordService } from "@/modules/auth/services/forgotPassword";
import { ForgotPasswordReq } from "../dtos/forgotPassword";
import { ResetPasswordReq } from "../dtos/resetPassword";
export declare class AuthService implements AuthServiceI {
    private readonly registerService;
    private readonly loginService;
    private readonly refreshTokenService;
    private readonly forgotPasswordService;
    constructor(registerService: RegisterService, loginService: LoginService, refreshTokenService: RefreshTokenService, forgotPasswordService: ForgotPasswordService);
    register(data: RegisterReqI): Promise<{
        msg: string;
    }>;
    login(data: LoginReqI): Promise<import("@/share").LoginResI>;
    refreshToken(data: RefreshTokenReq): Promise<import("@/share").LoginResI>;
    forgotPassword(data: ForgotPasswordReq): Promise<{
        msg: string;
    }>;
    resetPassword(data: ResetPasswordReq): Promise<{
        msg: string;
    }>;
}
