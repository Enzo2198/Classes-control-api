import { CanActivate, ExecutionContext } from "@nestjs/common";
import type { UserServiceI } from "@/share";
import { JwtService } from '@nestjs/jwt';
import { ClsService } from "nestjs-cls";
import { ConfigService } from "@nestjs/config";
export declare class AuthGuard implements CanActivate {
    private readonly jwtService;
    private readonly clsService;
    private readonly configService;
    private readonly userService;
    constructor(jwtService: JwtService, clsService: ClsService, configService: ConfigService, userService: UserServiceI);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractTokenFromHeader;
}
