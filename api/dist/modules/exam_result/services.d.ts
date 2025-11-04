import { BaseService } from "../base/services";
import { ExamResultEntity } from "@/modules/exam_result/entities";
import type { AnswerServiceI, ExamResultReqI, ExamResultResI, ExamResultServiceI } from "@/share";
import { Repository } from "typeorm";
import { ClsService } from "nestjs-cls";
export declare class ExamResultService extends BaseService<ExamResultEntity, ExamResultReqI, ExamResultResI> implements ExamResultServiceI {
    protected repository: Repository<ExamResultEntity>;
    protected cls: ClsService;
    private readonly answerService;
    constructor(repository: Repository<ExamResultEntity>, cls: ClsService, answerService: AnswerServiceI);
    protected getPublicColumns(): string[];
    findAndFilter(userId: number, examGroupId: number): Promise<any[]>;
    create(examResultReq: ExamResultReqI): Promise<ExamResultResI>;
    updateOne(id: number, examResultReq: ExamResultReqI): Promise<ExamResultResI>;
    private countCorrectAnswer;
}
