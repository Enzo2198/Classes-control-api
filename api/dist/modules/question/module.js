"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionModule = void 0;
const common_1 = require("@nestjs/common");
const share_1 = require("../../share");
const module_1 = require("../../database/module");
const entities_1 = require("./entities");
const services_1 = require("./services");
let QuestionModule = class QuestionModule {
};
exports.QuestionModule = QuestionModule;
exports.QuestionModule = QuestionModule = __decorate([
    (0, common_1.Module)({
        imports: [module_1.DatabaseModule],
        providers: [
            {
                provide: share_1.QuestionEntityRepository,
                useFactory: (dataSource) => dataSource.getRepository(entities_1.QuestionEntity),
                inject: [share_1.DATA_SOURCE]
            },
            {
                provide: share_1.QuestionServiceToken,
                useClass: services_1.QuestionService,
            }
        ],
        exports: [share_1.QuestionServiceToken]
    })
], QuestionModule);
//# sourceMappingURL=module.js.map