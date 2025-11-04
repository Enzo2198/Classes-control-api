import { type LoginResI, type UserServiceI } from "@/share";
import { RefreshTokenReq } from "@/modules/auth/dtos/refreshToken";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
export declare class RefreshTokenService {
    private readonly jwtService;
    private readonly configService;
    private readonly userService;
    constructor(jwtService: JwtService, configService: ConfigService, userService: UserServiceI);
    refreshToken(data: RefreshTokenReq): Promise<LoginResI>;
}
