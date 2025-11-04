import { ExamReqI } from "@/share";
import { BaseExam } from "./BaseExam";
import { UpdateQuestion } from "@/modules/question/dtos";
export declare class UpdateExam extends BaseExam implements ExamReqI {
    questions: UpdateQuestion[];
}
export declare class UpdateExamWithFile extends UpdateExam {
    examFile: any;
}
