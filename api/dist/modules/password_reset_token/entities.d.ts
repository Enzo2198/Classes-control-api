import { UserEntity } from "@/modules/user/entities";
import { BaseEntity } from "@/modules/base/entities";
export declare class PasswordResetTokenEntity extends BaseEntity {
    userId: number;
    token: string;
    expiresAt: Date;
    isUsed: boolean;
    user: UserEntity;
}
