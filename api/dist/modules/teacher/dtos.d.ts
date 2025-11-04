import { TeacherReqI } from "@/share";
export declare class TeacherReq implements TeacherReqI {
    name: string;
    email: string;
}
export declare class TeacherReqWithAvatar extends TeacherReq {
    avatar: any;
}
