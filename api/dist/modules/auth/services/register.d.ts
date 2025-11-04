import type { RegisterReqI, UserServiceI } from "@/share";
export declare class RegisterService {
    private readonly userService;
    constructor(userService: UserServiceI);
    register(data: RegisterReqI): Promise<{
        msg: string;
    }>;
}
