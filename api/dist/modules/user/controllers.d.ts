import * as share from "@/share";
import { ChangePasswordReq } from "@/modules/user/dtos";
export declare class UserController {
    private readonly userService;
    constructor(userService: share.UserServiceI);
    changePassword(data: ChangePasswordReq): Promise<{
        msg: string;
    }>;
}
