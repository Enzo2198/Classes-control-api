import { BaseEntity } from "@/modules/base/entities";
import { QuestionType } from "@/share/type/question";
export declare class QuestionEntity extends BaseEntity {
    question: string;
    index: number;
    type: QuestionType;
    correct_answer: string;
}
