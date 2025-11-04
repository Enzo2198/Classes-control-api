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
exports.ExamResultService = void 0;
const common_1 = require("@nestjs/common");
const services_1 = require("../base/services");
const share_1 = require("../../share");
const typeorm_1 = require("typeorm");
const nestjs_cls_1 = require("nestjs-cls");
const typeorm_transactional_1 = require("typeorm-transactional");
let ExamResultService = class ExamResultService extends services_1.BaseService {
    repository;
    cls;
    answerService;
    constructor(repository, cls, answerService) {
        super(repository, cls);
        this.repository = repository;
        this.cls = cls;
        this.answerService = answerService;
    }
    getPublicColumns() {
        return super.getPublicColumns().concat(['created_at']);
    }
    async findAndFilter(userId, examGroupId) {
        const query = this.repository
            .createQueryBuilder(this.getTableName())
            .select('er.id::int', 'id')
            .addSelect('er.exam_id::int', 'exam_id')
            .addSelect('er.user_id::int', 'user_id')
            .addSelect('er.status', 'status')
            .addSelect('er.device', 'device')
            .addSelect('er.number_of_correct_answer', 'number_of_correct_answer')
            .addSelect('er.score', 'score')
            .addSelect('er.created_at', 'created_at')
            .addSelect(subQuery => {
            return subQuery
                .select('COUNT(*)::int')
                .from('answer', 'a')
                .where('a.exam_result_id = er.id')
                .andWhere('a.active');
        }, 'number_of_question')
            .addSelect(subQuery => {
            return subQuery
                .select(`
            COALESCE(
              JSON_AGG(
                JSON_BUILD_OBJECT(
                  'id', a.id,
                  'question_exam_id', a.question_exam_id,
                  'question_id', qe.question_id,
                  'index', q.index,
                  'type', q.type,
                  'answer', a.answer,
                  'is_correct', a.is_correct
                )                      
            ), '[]')
            
          `)
                .from('answer', 'a')
                .leftJoin('question_exam', 'qe', 'qe.id = a.question_exam_id')
                .leftJoin('question', 'q', 'q.id = qe.question_id')
                .where('a.exam_result_id = er.id')
                .andWhere('a.active')
                .andWhere('q.active');
        }, 'answers')
            .from('exam_result', 'er')
            .innerJoin('exam', 'e', 'e.id = er.exam_id')
            .where('e.exam_group_id = :examGroupId', { examGroupId })
            .andWhere('er.user_id = :userId', { userId })
            .andWhere('er.active')
            .andWhere('e.active')
            .groupBy('er.id, er.exam_id, er.user_id, er.status, er.device, er.number_of_correct_answer, er.score, er.created_at');
        return await query.getRawMany();
    }
    async create(examResultReq) {
        const userId = this.getUserId();
        const { questions, ...rest } = examResultReq;
        const tempExamResultData = { ...rest, created_by: userId };
        const query = this.repository
            .createQueryBuilder(this.getTableName())
            .insert()
            .values(tempExamResultData)
            .returning(this.getPublicColumns());
        const response = await query.execute();
        if (!response || !Array.isArray(response.raw) || response.raw.length === 0) {
            throw new common_1.InternalServerErrorException('Failed to create new record');
        }
        const examResultId = response.raw[0].id;
        const answersWithExamResultId = questions.map(q => ({
            ...q,
            exam_result_id: examResultId,
        }));
        const newAnswers = await Promise.all(answersWithExamResultId
            .map(q => this.answerService.create(q)));
        const number_of_correct_answer = this.countCorrectAnswer(newAnswers);
        const queryToUpdate = this.repository
            .createQueryBuilder(this.getTableName())
            .update()
            .set({ number_of_correct_answer })
            .where('id = :id and active = :active', { id: examResultId, active: true })
            .returning(this.getPublicColumns());
        const result = await queryToUpdate.execute();
        if (!result || !Array.isArray(result.raw) || result.raw.length === 0) {
            throw new common_1.InternalServerErrorException('Failed to update exam result with answers');
        }
        const number_of_question = newAnswers.length;
        return { ...result.raw[0], answers: newAnswers, number_of_question };
    }
    async updateOne(id, examResultReq) {
        const userId = this.getUserId();
        const { questions: updatingQuestions, ...rest } = examResultReq;
        const updatedQuestions = await this.answerService.updateMany(updatingQuestions);
        const number_of_correct_answer = this.countCorrectAnswer(updatedQuestions);
        const query = this.repository
            .createQueryBuilder(this.getTableName())
            .update()
            .set({ ...rest, updated_by: userId, number_of_correct_answer })
            .where('id = :id and active = :active', { id, active: true })
            .returning(this.getPublicColumns());
        const response = await query.execute();
        if (!response || !Array.isArray(response.raw) || response.raw.length === 0) {
            throw new common_1.InternalServerErrorException('Failed to update exam result with answers');
        }
        const number_of_question = updatedQuestions.length;
        return { ...response.raw[0], answers: updatedQuestions, number_of_question };
    }
    countCorrectAnswer(answers) {
        let correctAnswer = 0;
        for (const answer of answers) {
            const isCorrect = answer.is_correct;
            if (!isCorrect || isCorrect.includes(false))
                continue;
            correctAnswer++;
        }
        return correctAnswer;
    }
};
exports.ExamResultService = ExamResultService;
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExamResultService.prototype, "create", null);
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], ExamResultService.prototype, "updateOne", null);
exports.ExamResultService = ExamResultService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(share_1.ExamResultEntityRepository)),
    __param(2, (0, common_1.Inject)(share_1.AnswerServiceToken)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        nestjs_cls_1.ClsService, Object])
], ExamResultService);
//# sourceMappingURL=services.js.map