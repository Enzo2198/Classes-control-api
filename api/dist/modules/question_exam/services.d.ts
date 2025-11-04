import { Repository } from "typeorm";
import { QuestionExamEntity } from "./entities";
import { BaseService } from "@/modules/base/services";
import { QuestionExamServiceI } from "@/share";
import { ClsService } from "nestjs-cls";
import { QuestionExamReqI, QuestionExamResI } from "@/share/type/question_exam";
export declare class QuestionExamService extends BaseService<QuestionExamEntity, QuestionExamReqI, QuestionExamResI> implements QuestionExamServiceI {
    protected repository: Repository<QuestionExamEntity>;
    protected cls: ClsService;
    constructor(repository: Repository<QuestionExamEntity>, cls: ClsService);
}
