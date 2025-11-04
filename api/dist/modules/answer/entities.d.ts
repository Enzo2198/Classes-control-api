import { BaseEntity } from "@/modules/base/entities";
import { ExamResultEntity } from "@/modules/exam_result/entities";
import { QuestionExamEntity } from "@/modules/question_exam/entities";
export declare class AnswerEntity extends BaseEntity {
    exam_result_id: number;
    question_exam_id: number;
    answer: string;
    exam_result: ExamResultEntity;
    question_exam: QuestionExamEntity;
    is_correct: boolean[] | null;
}
