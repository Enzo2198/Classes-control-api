import { InvitationReq } from "@/modules/invitation/dots";
import * as share from "@/share";
export declare class InvitationController {
    private invitationService;
    constructor(invitationService: share.InvitationServiceI);
    invite(invitation: InvitationReq): void;
}
