import { Repository, SelectQueryBuilder } from "typeorm";
import { UserEntity } from "./entities";
import { BaseService } from "@/modules/base/services";
import { ChangePasswordReqI, UserReqI, UserResI, UserServiceI, UserWithPassI } from "@/share";
import { ClsService } from "nestjs-cls";
import { ConfigService } from "@nestjs/config";
export declare class UserService extends BaseService<UserEntity, UserReqI, UserResI> implements UserServiceI {
    protected readonly repository: Repository<UserEntity>;
    protected readonly cls: ClsService;
    private readonly configService;
    constructor(repository: Repository<UserEntity>, cls: ClsService, configService: ConfigService);
    protected getPublicColumns(): string[];
    protected handleSelect(): SelectQueryBuilder<UserEntity>;
    findUserByEmailWithPassword(email: string): Promise<UserWithPassI | null>;
    private findUserByIdWithPassword;
    changePassword(data: ChangePasswordReqI): Promise<{
        msg: string;
    }>;
}
