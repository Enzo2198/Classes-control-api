import { MailServiceI, SendMailOptions } from "@/share";
export declare class MailService implements MailServiceI {
    private readonly transporter;
    private readonly logger;
    constructor();
    sendMail(options: SendMailOptions): Promise<void>;
}
