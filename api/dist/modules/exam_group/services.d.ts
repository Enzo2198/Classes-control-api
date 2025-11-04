import { Repository } from "typeorm";
import { ClsService } from "nestjs-cls";
import { BaseService } from "@/modules/base/services";
import { ExamGroupEntity } from "@/modules/exam_group/entities";
import { ExamGroupI, ExamGroupReqI, ExamGroupServiceI } from "@/share";
export declare class ExamGroupService extends BaseService<ExamGroupEntity, ExamGroupReqI, ExamGroupI> implements ExamGroupServiceI {
    protected cls: ClsService;
    protected repository: Repository<ExamGroupEntity>;
    constructor(cls: ClsService, repository: Repository<ExamGroupEntity>);
    protected getPublicColumns(): string[];
}
