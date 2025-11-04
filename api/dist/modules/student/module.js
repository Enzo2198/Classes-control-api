"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentModule = void 0;
const common_1 = require("@nestjs/common");
const controllers_1 = require("./controllers");
const share_1 = require("../../share");
const services_1 = require("./services");
const module_1 = require("../user/module");
const module_2 = require("../file/module");
let StudentModule = class StudentModule {
};
exports.StudentModule = StudentModule;
exports.StudentModule = StudentModule = __decorate([
    (0, common_1.Module)({
        imports: [module_1.UserModule, module_2.FileModule],
        controllers: [controllers_1.StudentController],
        providers: [
            {
                provide: share_1.StudentServiceToken,
                useClass: services_1.StudentService
            }
        ],
    })
], StudentModule);
//# sourceMappingURL=module.js.map