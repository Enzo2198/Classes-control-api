import { ExamReqI } from "@/share";
import { CreateQuestion } from "@/modules/question/dtos";
import { BaseExam } from "./BaseExam";
export declare class CreateExam extends BaseExam implements ExamReqI {
    questions: CreateQuestion[];
}
export declare class CreateExamWithFile extends CreateExam {
    examFile: any;
}
