"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamGroupModule = void 0;
const common_1 = require("@nestjs/common");
const module_1 = require("../../database/module");
const module_2 = require("../user/module");
const controllers_1 = require("./controllers");
const share_1 = require("../../share");
const entities_1 = require("./entities");
const services_1 = require("./services");
let ExamGroupModule = class ExamGroupModule {
};
exports.ExamGroupModule = ExamGroupModule;
exports.ExamGroupModule = ExamGroupModule = __decorate([
    (0, common_1.Module)({
        imports: [module_1.DatabaseModule, module_2.UserModule],
        controllers: [controllers_1.ExamGroupController],
        providers: [{
                provide: share_1.ExamGroupEntityRepository,
                useFactory: (dataSource) => dataSource.getRepository(entities_1.ExamGroupEntity),
                inject: [share_1.DATA_SOURCE]
            }, {
                provide: share_1.ExamGroupServiceToken,
                useClass: services_1.ExamGroupService
            }]
    })
], ExamGroupModule);
//# sourceMappingURL=module.js.map