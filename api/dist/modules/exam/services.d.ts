import { BaseService } from "@/modules/base/services";
import { ExamEntity } from "./entities";
import type { ExamReqI, ExamResI, ExamServiceI, QuestionServiceI } from "@/share";
import { ClsService } from "nestjs-cls";
import { Repository, SelectQueryBuilder } from "typeorm";
export declare class ExamService extends BaseService<ExamEntity, ExamReqI, ExamResI> implements ExamServiceI {
    protected readonly cls: ClsService;
    protected readonly repository: Repository<ExamEntity>;
    private readonly questionService;
    constructor(cls: ClsService, repository: Repository<ExamEntity>, questionService: QuestionServiceI);
    protected handleSelect(): SelectQueryBuilder<ExamEntity>;
    create(examReq: ExamReqI): Promise<ExamResI>;
}
