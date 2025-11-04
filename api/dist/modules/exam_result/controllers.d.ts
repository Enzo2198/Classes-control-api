import { type ExamResultServiceI } from "@/share";
import { CreateExamResult, UpdateExamResult } from "./dtos";
export declare class ExamResultController {
    private readonly examResultService;
    constructor(examResultService: ExamResultServiceI);
    findAll(userId: number, examGroupId: number): Promise<import("@/share").ExamResultReqI[]>;
    create(data: CreateExamResult): Promise<import("@/share").ExamResultResI>;
    findOne(id: number): Promise<import("@/share").ExamResultResI>;
    updateOne(id: number, data: UpdateExamResult): Promise<import("@/share").ExamResultResI>;
}
