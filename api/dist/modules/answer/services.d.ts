import { Repository } from "typeorm";
import { ClsService } from "nestjs-cls";
import { BaseService } from '../base/services';
import { AnswerEntity } from "@/modules/answer/entities";
import type { AnswerReqI, AnswerResI, AnswerServiceI, QuestionServiceI } from '@/share';
export declare class AnswerService extends BaseService<AnswerEntity, AnswerReqI, AnswerResI> implements AnswerServiceI {
    protected repository: Repository<AnswerEntity>;
    protected cls: ClsService;
    private readonly questionService;
    constructor(repository: Repository<AnswerEntity>, cls: ClsService, questionService: QuestionServiceI);
    create(answerReq: AnswerReqI): Promise<AnswerResI>;
    updateMany(answers: AnswerReqI[]): Promise<AnswerResI[]>;
}
