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
exports.QuestionService = void 0;
const common_1 = require("@nestjs/common");
const services_1 = require("../base/services");
const share_1 = require("../../share");
const nestjs_cls_1 = require("nestjs-cls");
const typeorm_1 = require("typeorm");
const typeorm_transactional_1 = require("typeorm-transactional");
let QuestionService = class QuestionService extends services_1.BaseService {
    cls;
    repository;
    constructor(cls, repository) {
        super(repository, cls);
        this.cls = cls;
        this.repository = repository;
    }
    async createMany(questions) {
        const userId = this.getUserId();
        if (!questions?.length)
            return [];
        const questionsWithUser = questions.map((q) => ({
            ...q,
            created_by: userId,
            question: q.question ? q.question : undefined,
        }));
        const result = await this.repository
            .createQueryBuilder("question")
            .insert()
            .values(questionsWithUser)
            .returning(['id', 'index', 'type', 'correct_answer', 'question'])
            .execute();
        if (!result.raw?.length)
            throw new common_1.InternalServerErrorException('Failed to create questions');
        return result.raw;
    }
    async updateMany(questions) {
        const userId = this.getUserId();
        if (!questions?.length)
            return [];
        const questionsData = questions.map((q) => `(${q.id},${q.index},'${q.type}'::question_type_enum,'${q.correct_answer}',${q.exam_id},${userId})`).join(',');
        const query = `
          WITH questions_to_update(id, index, type, correct_answer, exam_id, updated_by) 
              AS (VALUES ${questionsData})
          UPDATE "${this.getTableName()}" AS q
          SET 
              "index" = qtu.index,
              "type" = qtu.type,
              "correct_answer" = qtu.correct_answer,
              "updated_by" = qtu.updated_by 
          FROM questions_to_update AS qtu
          WHERE q.id = qtu.id
          RETURNING q.id, q.index, q.type, q.correct_answer;
      `;
        const result = await this.repository.query(query);
        if (!result || result.length === 0)
            throw new common_1.InternalServerErrorException('Failed to update questions');
        return result[0];
    }
};
exports.QuestionService = QuestionService;
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], QuestionService.prototype, "createMany", null);
__decorate([
    (0, typeorm_transactional_1.Transactional)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], QuestionService.prototype, "updateMany", null);
exports.QuestionService = QuestionService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(share_1.QuestionEntityRepository)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService,
        typeorm_1.Repository])
], QuestionService);
//# sourceMappingURL=services.js.map