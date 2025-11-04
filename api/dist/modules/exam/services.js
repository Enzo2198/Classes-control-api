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
exports.ExamService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_transactional_1 = require("typeorm-transactional");
const services_1 = require("../base/services");
const share_1 = require("../../share");
const nestjs_cls_1 = require("nestjs-cls");
const typeorm_1 = require("typeorm");
let ExamService = class ExamService extends services_1.BaseService {
    cls;
    repository;
    questionService;
    constructor(cls, repository, questionService) {
        super(repository, cls);
        this.cls = cls;
        this.repository = repository;
        this.questionService = questionService;
    }
    handleSelect() {
        return this.repository
            .createQueryBuilder('exam')
            .select([
            'exam.id AS id',
            'exam.exam_group_id::int AS exam_group_id',
            'exam.name AS name',
            'exam.code AS code',
            'exam.total_time AS total_time',
            'exam.number_of_question AS number_of_question',
            'exam.description AS description',
            `coalesce(
        json_agg(
          json_build_object(
            'id', q.id,
            'index', q.index,
            'type', q.type,
            'correct_answer', q.correct_answer
          )
        ) filter (where q.active = true and q.deleted_at is null),
      '[]') AS questions`,
            `json_build_object(
        'id', f.id,
        'url', f.viewable_url,
        'file_type', f.file_type
      ) AS file`
        ])
            .leftJoin('question_exam', 'qe', 'qe.exam_id = exam.id')
            .leftJoin('question', 'q', 'q.id = qe.question_id')
            .leftJoin('file', 'f', 'f.id = exam.file_id')
            .where('exam.active = true')
            .andWhere('exam.deleted_at IS NULL')
            .groupBy('exam.id, f.id');
    }
    async create(examReq) {
        const userId = this.getUserId();
        const { questions, ...examData } = examReq;
        if (!questions?.length)
            throw new common_1.BadRequestException('Exam must include at least one question');
        const existing = await this.repository.findOne({ where: { code: examData.code } });
        if (existing)
            throw new common_1.ConflictException(`Mã đề ${examData.code} đã có`);
        const [exam] = await this.repository
            .createQueryBuilder()
            .insert()
            .values({ ...examData, created_by: userId })
            .returning('*')
            .execute()
            .then(res => res.raw);
        if (!exam)
            throw new common_1.InternalServerErrorException(`Failed to create exam`);
        const newQuestions = await this.questionService.createMany(questions);
        const values = newQuestions.map((q) => ({
            exam_id: exam.id,
            question_id: q.id
        }));
        await this.repository.manager
            .createQueryBuilder()
            .insert()
            .into('question_exam')
            .values(values)
            .execute();
        return { ...exam, questions: newQuestions };
    }
};
exports.ExamService = ExamService;
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExamService.prototype, "create", null);
exports.ExamService = ExamService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(share_1.ExamEntityRepository)),
    __param(2, (0, common_1.Inject)(share_1.QuestionServiceToken)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        typeorm_1.Repository, Object])
], ExamService);
//# sourceMappingURL=services.js.map