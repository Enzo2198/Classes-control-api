import type { ExamServiceI, FileServiceI } from "@/share";
import { CreateExam, UpdateExam } from "@/modules/exam/dtos";
export declare class ExamController {
    private readonly examService;
    private readonly fileService;
    constructor(examService: ExamServiceI, fileService: FileServiceI);
    findAll(examGroupId?: number): Promise<import("@/share").ExamResI[]>;
    findOne(id: number): Promise<import("@/share").ExamResI>;
    create(data: CreateExam, file: Express.Multer.File): Promise<import("@/share").ExamResI>;
    updateOne(id: number, data: UpdateExam, file?: Express.Multer.File): Promise<import("@/share").ExamResI>;
    softDelete(id: number): Promise<{
        msg: string;
    }>;
}
