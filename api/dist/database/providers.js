"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseProviders = void 0;
const typeorm_1 = require("typeorm");
const share_1 = require("../share");
const process = __importStar(require("node:process"));
const entities_1 = require("../modules/user/entities");
const entities_2 = require("../modules/class/entities");
const entities_3 = require("../modules/user_class/entities");
const typeorm_transactional_1 = require("typeorm-transactional");
const subcriber_1 = require("../modules/class/subcriber");
const entities_4 = require("../modules/exam/entities");
const subcriber_2 = require("../modules/exam/subcriber");
const entities_5 = require("../modules/question/entities");
const subcriber_3 = require("../modules/question/subcriber");
const entities_6 = require("../modules/file/entities");
const subcriber_4 = require("../modules/user/subcriber");
const entities_7 = require("../modules/question_exam/entities");
const subcriber_5 = require("../modules/exam_result/subcriber");
const entities_8 = require("../modules/answer/entities");
const entities_9 = require("../modules/exam_result/entities");
const subcriber_6 = require("../modules/exam_group/subcriber");
const entities_10 = require("../modules/exam_group/entities");
const entities_11 = require("../modules/password_reset_token/entities");
exports.databaseProviders = [
    {
        provide: share_1.DATA_SOURCE,
        useFactory: async () => {
            const dataSource = new typeorm_1.DataSource({
                type: 'postgres',
                host: process.env.DB_HOST,
                port: parseInt(process.env.DB_PORT ?? '5432'),
                username: process.env.DB_USERNAME,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                entities: [
                    entities_1.UserEntity,
                    entities_2.ClassEntity,
                    entities_3.UserClassEntity,
                    entities_4.ExamEntity,
                    entities_5.QuestionEntity,
                    entities_7.QuestionExamEntity,
                    entities_8.AnswerEntity,
                    entities_6.FileEntity,
                    entities_9.ExamResultEntity,
                    entities_10.ExamGroupEntity,
                    entities_11.PasswordResetTokenEntity
                ],
                subscribers: [
                    subcriber_1.ClassSubscriber,
                    subcriber_2.ExamSubscriber,
                    subcriber_6.ExamGroupSubscriber,
                    subcriber_5.ExamResultSubscriber,
                    subcriber_3.QuestionSubscriber,
                    subcriber_4.UserSubscriber,
                ],
                synchronize: true,
            });
            await dataSource.initialize();
            (0, typeorm_transactional_1.addTransactionalDataSource)(dataSource);
            return dataSource;
        },
    },
];
//# sourceMappingURL=providers.js.map