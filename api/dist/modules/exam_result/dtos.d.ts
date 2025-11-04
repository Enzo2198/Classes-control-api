import { ExamResultReqI } from "@/share/type/exam_result";
import { CreateAnswer, UpdateAnswer } from "@/modules/answer/dtos";
declare class ExamResultBase {
    exam_id: number;
    user_id: number;
    status: string;
    device: string;
}
export declare class CreateExamResult extends ExamResultBase implements ExamResultReqI {
    questions: CreateAnswer[];
}
export declare class UpdateExamResult extends ExamResultBase implements ExamResultReqI {
    questions: UpdateAnswer[];
}
export {};
