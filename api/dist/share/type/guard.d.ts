import { AvatarInfo, Role, UserResI } from "@/share";
export interface ReqWithUserI extends Request {
    request: {
        id: number;
        sub: number;
        data: TokenPayloadData;
        iat: number;
        exp: number;
    };
    user: UserResI;
}
export interface TokenPayload {
    sub: number;
    data: TokenPayloadData;
    iat: number;
    exp: number;
}
export interface TokenPayloadData {
    name: string;
    email: string;
    role: Role;
    avatar_info: AvatarInfo | null;
}
