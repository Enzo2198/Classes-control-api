import type { ClassServiceI, InvitationI, InvitationServiceI, UserClassServiceI, UserServiceI } from "@/share";
export declare class InvitationService implements InvitationServiceI {
    private readonly userClassService;
    private readonly classService;
    private readonly userService;
    constructor(userClassService: UserClassServiceI, classService: ClassServiceI, userService: UserServiceI);
    invite(invitation: InvitationI): Promise<{
        msg: string;
    }>;
    private findClassDirectly;
}
