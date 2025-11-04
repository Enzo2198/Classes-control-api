import { BaseEntity } from "@/modules/base/entities";
import { FileEntity } from "@/modules/file/entities";
import { ExamGroupEntity } from "@/modules/exam_group/entities";
export declare class ExamEntity extends BaseEntity {
    exam_group_id: number;
    name: string;
    code: string;
    description: string;
    number_of_question: number;
    total_time: number;
    file_id: number | null;
    file: FileEntity;
    examGroup: ExamGroupEntity;
}
