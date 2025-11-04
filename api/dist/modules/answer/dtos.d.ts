import { AnswerReqI } from "@/share/type/answer";
export declare class CreateAnswer implements AnswerReqI {
    question_id: number;
    answer: string;
    exam_result_id?: number;
}
export declare class UpdateAnswer extends CreateAnswer implements AnswerReqI {
    id: number;
    is_correct: boolean[] | null;
}
