import { BaseEntity } from "@/modules/base/entities";
import { UserEntity } from "@/modules/user/entities";
import { ExamEntity } from "../exam/entities";
import { AnswerEntity } from "@/modules/answer/entities";
export declare class ExamResultEntity extends BaseEntity {
    user_id: number;
    exam_id: number;
    status: string;
    device: string;
    number_of_correct_answer: number;
    score: number | null;
    user: UserEntity;
    exam: ExamEntity;
    answers: AnswerEntity[];
}
