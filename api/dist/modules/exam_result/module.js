"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamResultModule = void 0;
const common_1 = require("@nestjs/common");
const module_1 = require("../../database/module");
const module_2 = require("../user/module");
const controllers_1 = require("./controllers");
const entities_1 = require("./entities");
const share_1 = require("../../share");
const services_1 = require("./services");
const module_3 = require("../answer/module");
let ExamResultModule = class ExamResultModule {
};
exports.ExamResultModule = ExamResultModule;
exports.ExamResultModule = ExamResultModule = __decorate([
    (0, common_1.Module)({
        imports: [module_1.DatabaseModule, module_2.UserModule, module_3.AnswerModule],
        controllers: [controllers_1.ExamResultController],
        providers: [{
                provide: share_1.ExamResultEntityRepository,
                useFactory: (dataSource) => dataSource.getRepository(entities_1.ExamResultEntity),
                inject: [share_1.DATA_SOURCE]
            }, {
                provide: share_1.ExamResultServiceToken,
                useClass: services_1.ExamResultService
            }],
    })
], ExamResultModule);
//# sourceMappingURL=module.js.map