import { RegisterReqI, Role } from "@/share";
export declare class RegisterReq implements RegisterReqI {
    name: string;
    email: string;
    role: Role;
    password: string;
    status: string;
}
