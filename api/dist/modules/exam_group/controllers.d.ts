import { ExamGroupReq } from "@/modules/exam_group/dtos";
import { type ExamGroupServiceI } from "@/share";
export declare class ExamGroupController {
    private readonly examGroupService;
    constructor(examGroupService: ExamGroupServiceI);
    findAll(classId?: number): Promise<import("@/share").ExamGroupResI[]>;
    findOne(id: number): Promise<import("@/share").ExamGroupResI>;
    create(data: ExamGroupReq): Promise<import("@/share").ExamGroupResI>;
    updateOne(id: number, data: ExamGroupReq): Promise<import("@/share").ExamGroupResI>;
    softDelete(id: number): Promise<{
        msg: string;
    }>;
}
