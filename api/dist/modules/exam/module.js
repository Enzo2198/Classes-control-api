"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamModule = void 0;
const module_1 = require("../../database/module");
const module_2 = require("../user/module");
const common_1 = require("@nestjs/common");
const controllers_1 = require("./controllers");
const share_1 = require("../../share");
const entities_1 = require("./entities");
const services_1 = require("./services");
const module_3 = require("../question_exam/module");
const services_2 = require("../question_exam/services");
const module_4 = require("../question/module");
const module_5 = require("../file/module");
let ExamModule = class ExamModule {
};
exports.ExamModule = ExamModule;
exports.ExamModule = ExamModule = __decorate([
    (0, common_1.Module)({
        imports: [module_1.DatabaseModule, module_2.UserModule, module_3.QuestionExamModule, module_4.QuestionModule, module_5.FileModule],
        controllers: [controllers_1.ExamController],
        providers: [
            {
                provide: share_1.ExamEntityRepository,
                useFactory: (dataSource) => dataSource.getRepository(entities_1.ExamEntity),
                inject: [share_1.DATA_SOURCE]
            },
            {
                provide: share_1.ExamServiceToken,
                useClass: services_1.ExamService
            },
            {
                provide: share_1.QuestionExamServiceToken,
                useClass: services_2.QuestionExamService
            },
        ],
        exports: [share_1.ExamServiceToken]
    })
], ExamModule);
//# sourceMappingURL=module.js.map