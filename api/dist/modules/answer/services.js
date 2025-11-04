"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnswerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const nestjs_cls_1 = require("nestjs-cls");
const typeorm_transactional_1 = require("typeorm-transactional");
const services_1 = require("../base/services");
const share_1 = require("../../share");
const question_1 = require("../../share/type/question");
let AnswerService = class AnswerService extends services_1.BaseService {
    repository;
    cls;
    questionService;
    constructor(repository, cls, questionService) {
        super(repository, cls);
        this.repository = repository;
        this.cls = cls;
        this.questionService = questionService;
    }
    async create(answerReq) {
        const { question_id, answer, exam_result_id } = answerReq;
        const questionExam = await this.repository.manager
            .createQueryBuilder()
            .select('qe.id', 'id')
            .from('question_exam', 'qe')
            .innerJoin('exam_result', 'er', 'er.exam_id = qe.exam_id')
            .where('qe.question_id = :questionId', { questionId: question_id })
            .andWhere('er.id = :examResultId', { examResultId: exam_result_id })
            .getRawOne();
        if (!questionExam) {
            throw new common_1.InternalServerErrorException(`Question exam not found for question_id ${question_id} and exam_result_id ${exam_result_id}`);
        }
        const question_exam_id = questionExam.id;
        const question = await this.questionService.findOne(question_id);
        if (!question)
            throw new common_1.InternalServerErrorException(`Question ${question_id} not found`);
        const { type: questionType, correct_answer } = question;
        let isCorrect;
        if (questionType === question_1.QuestionType.LONG_RESPONSE) {
            isCorrect = null;
        }
        else if (answer === '') {
            isCorrect = [false];
        }
        else {
            const arrayOfCorrectAnswers = correct_answer.split(',').map(a => a.trim());
            const arrayOfAnswers = answer.split(',').map(a => a.trim());
            const allMatch = arrayOfAnswers.length === arrayOfCorrectAnswers.length &&
                arrayOfAnswers.every(a => arrayOfCorrectAnswers.includes(a));
            isCorrect = [allMatch];
        }
        const data = {
            ...answerReq,
            question_exam_id,
            is_correct: isCorrect
        };
        return await super.create(data);
    }
    async updateMany(answers) {
        const userId = this.getUserId();
        if (!answers || answers.length === 0)
            return [];
        const escapeLiteral = (str) => str.replace(/'/g, "''");
        const answersData = answers.map((a) => {
            const { id, question_id, answer, is_correct } = a;
            const pgArray = is_correct
                ? `'{${is_correct.map(val => val ? 'true' : 'false').join(',')} }'::boolean[]`
                : `NULL`;
            return `(${id}, ${question_id}, '${escapeLiteral(answer)}', ${pgArray}, ${userId})`;
        }).join(',');
        const query = `
          WITH answers_to_update(id, question_exam_id, answer, is_correct, updated_by) AS (VALUES ${answersData})
          UPDATE "${this.getTableName()}" AS a
          SET "is_correct" = atu.is_correct,
              "updated_by" = atu.updated_by FROM answers_to_update AS atu
          WHERE a.id = atu.id
              RETURNING a.id
              , a.question_exam_id
              , a.answer
              , a.is_correct;
      `;
        const result = await this.repository.query(query);
        if (!result || result.length === 0)
            throw new common_1.InternalServerErrorException('Failed to update results');
        return result[0];
    }
};
exports.AnswerService = AnswerService;
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], AnswerService.prototype, "updateMany", null);
exports.AnswerService = AnswerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(share_1.AnswerEntityRepository)),
    __param(2, (0, common_1.Inject)(share_1.QuestionServiceToken)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        nestjs_cls_1.ClsService, Object])
], AnswerService);
//# sourceMappingURL=services.js.map