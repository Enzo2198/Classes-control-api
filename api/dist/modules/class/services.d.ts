import { BaseService } from "@/modules/base/services";
import { Repository, SelectQueryBuilder } from "typeorm";
import { ClassEntity } from "@/modules/class/entities";
import { ClassI } from "@/share";
import type { ClassReqI, ClassResI, ClassServiceI } from "@/share";
import { UserClassService } from "@/modules/user_class/services";
import { ClsService } from "nestjs-cls";
export declare class ClassService extends BaseService<ClassEntity, ClassReqI, ClassResI> implements ClassServiceI {
    protected readonly cls: ClsService;
    protected readonly repository: Repository<ClassEntity>;
    private readonly userClassService;
    constructor(cls: ClsService, repository: Repository<ClassEntity>, userClassService: UserClassService);
    protected handleSelect(): SelectQueryBuilder<ClassEntity>;
    find(condition?: {}): Promise<any[]>;
    findOne(id: number): Promise<any>;
    createAndJoinClass(classReq: ClassReqI): Promise<ClassI>;
    updateOne(id: number, classReq: ClassReqI): Promise<ClassResI>;
    softDelete(id: number): Promise<{
        msg: string;
    }>;
}
