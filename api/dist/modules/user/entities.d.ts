import { BaseEntity } from "@/modules/base/entities";
import { Role } from "@/share";
import { FileEntity } from "@/modules/file/entities";
export declare class UserEntity extends BaseEntity {
    name: string;
    email: string;
    password: string;
    role: Role;
    status: string;
    avatar: number | null;
    file: FileEntity;
}
