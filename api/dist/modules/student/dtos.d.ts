import { StudentReqI } from "@/share";
export declare class StudentReq implements StudentReqI {
    name: string;
    email: string;
}
export declare class StudentReqWithAvatar extends StudentReq {
    avatar: any;
}
