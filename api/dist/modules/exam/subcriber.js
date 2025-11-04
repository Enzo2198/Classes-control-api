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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamSubscriber = void 0;
const typeorm_1 = require("typeorm");
const subcriber_1 = require("../base/subcriber");
const entities_1 = require("./entities");
const entities_2 = require("../question_exam/entities");
const entities_3 = require("../exam_result/entities");
let ExamSubscriber = class ExamSubscriber extends subcriber_1.BaseCascadeSubscriber {
    constructor() {
        super([
            { childEntity: entities_2.QuestionExamEntity, foreignKey: "exam_id" },
            { childEntity: entities_3.ExamResultEntity, foreignKey: "exam_id" }
        ]);
    }
    listenTo() {
        return entities_1.ExamEntity;
    }
};
exports.ExamSubscriber = ExamSubscriber;
exports.ExamSubscriber = ExamSubscriber = __decorate([
    (0, typeorm_1.EventSubscriber)(),
    __metadata("design:paramtypes", [])
], ExamSubscriber);
//# sourceMappingURL=subcriber.js.map