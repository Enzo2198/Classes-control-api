import { ExamGroupReqI } from "@/share";
export declare class ExamGroupReq implements ExamGroupReqI {
    name: string;
    class_id: number;
    start_time: Date;
    await_time: number;
    is_once: boolean;
    is_save_local: boolean;
}
