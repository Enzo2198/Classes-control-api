import { Repository } from "typeorm";
import { UserClassEntity } from "./entities";
import { BaseService } from "@/modules/base/services";
import type { UserClassServiceI } from "@/share";
import { ClassUserReqI, ClassUserResI } from "@/share/type/user_class";
import { ClsService } from "nestjs-cls";
export declare class UserClassService extends BaseService<UserClassEntity, ClassUserReqI, ClassUserResI> implements UserClassServiceI {
    protected repository: Repository<UserClassEntity>;
    protected cls: ClsService;
    constructor(repository: Repository<UserClassEntity>, cls: ClsService);
}
