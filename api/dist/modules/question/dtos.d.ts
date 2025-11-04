import { QuestionReqI, QuestionType } from "@/share/type/question";
export declare class CreateQuestion implements QuestionReqI {
    index: number;
    type: QuestionType;
    correct_answer: string;
    question?: string;
}
export declare class UpdateQuestion extends CreateQuestion {
    id?: number;
}
