"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const module_1 = require("./modules/user/module");
const module_2 = require("./database/module");
const module_3 = require("./modules/class/module");
const module_4 = require("./modules/teacher/module");
const module_5 = require("./modules/student/module");
const module_6 = require("./modules/invitation/module");
const module_7 = require("./modules/auth/module");
const nestjs_cls_1 = require("nestjs-cls");
const config_1 = require("@nestjs/config");
const module_8 = require("./modules/exam/module");
const module_9 = require("./modules/question/module");
const module_10 = require("./modules/pdf-viewer/module");
const module_11 = require("./modules/exam_result/module");
const module_12 = require("./modules/exam_group/module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            nestjs_cls_1.ClsModule.forRoot({
                global: true,
                middleware: {
                    mount: true,
                }
            }),
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            module_2.DatabaseModule,
            module_7.AuthModule,
            module_1.UserModule,
            module_4.TeacherModule,
            module_5.StudentModule,
            module_3.ClassModule,
            module_6.InvitationModule,
            module_12.ExamGroupModule,
            module_8.ExamModule,
            module_9.QuestionModule,
            module_10.PdfViewerModule,
            module_11.ExamResultModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map