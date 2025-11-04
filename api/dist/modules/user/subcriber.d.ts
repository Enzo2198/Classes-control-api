import { BaseCascadeSubscriber } from "@/modules/base/subcriber";
import { UserEntity } from "@/modules/user/entities";
export declare class UserSubscriber extends BaseCascadeSubscriber<UserEntity> {
    constructor();
    listenTo(): Function | string;
}
