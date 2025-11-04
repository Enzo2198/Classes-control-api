import type { LoginReqI, LoginResI, UserServiceI } from "@/share";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
export declare class LoginService {
    private readonly jwrService;
    private readonly configService;
    private readonly userService;
    constructor(jwrService: JwtService, configService: ConfigService, userService: UserServiceI);
    login(data: LoginReqI): Promise<LoginResI>;
}
