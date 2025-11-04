import { BaseService } from "@/modules/base/services";
import { QuestionEntity } from "@/modules/question/entities";
import { QuestionReqI, QuestionResI } from "@/share/type/question";
import { type QuestionServiceI } from "@/share";
import { ClsService } from "nestjs-cls";
import { Repository } from "typeorm";
export declare class QuestionService extends BaseService<QuestionEntity, QuestionReqI, QuestionResI> implements QuestionServiceI {
    protected cls: ClsService;
    protected readonly repository: Repository<QuestionEntity>;
    constructor(cls: ClsService, repository: Repository<QuestionEntity>);
    createMany(questions: QuestionReqI[]): Promise<QuestionResI[]>;
    updateMany(questions: QuestionReqI[]): Promise<QuestionResI[]>;
}
