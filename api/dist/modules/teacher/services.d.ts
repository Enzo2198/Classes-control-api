import { UserService } from "@/modules/user/services";
import { TeacherServiceI } from "@/share";
import { SelectQueryBuilder } from "typeorm";
import { UserEntity } from "@/modules/user/entities";
export declare class TeacherService extends UserService implements TeacherServiceI {
    protected handleFind(query: SelectQueryBuilder<UserEntity>, condition: Partial<Record<keyof UserEntity, any>>): SelectQueryBuilder<UserEntity>;
    updateOne(id: number, data: Partial<UserEntity>): Promise<import("@/share").UserResI>;
    softDelete(id: number): Promise<{
        msg: string;
    }>;
}
