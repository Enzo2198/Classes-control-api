import { UserService } from "@/modules/user/services";
import { StudentServiceI } from "@/share";
import { UserEntity } from "@/modules/user/entities";
import { SelectQueryBuilder } from "typeorm";
export declare class StudentService extends UserService implements StudentServiceI {
    protected handleFind(query: SelectQueryBuilder<UserEntity>, condition: Partial<Record<keyof UserEntity, any>>): SelectQueryBuilder<UserEntity>;
    updateOne(id: number, data: Partial<UserEntity>): Promise<import("@/share").UserResI>;
    softDelete(id: number): Promise<{
        msg: string;
    }>;
}
