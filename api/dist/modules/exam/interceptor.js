"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamInterceptor = void 0;
const common_1 = require("@nestjs/common");
const interceptor_1 = require("../base/interceptor");
const share_1 = require("../../share");
let ExamInterceptor = class ExamInterceptor extends interceptor_1.BaseInterceptor {
    transform(item, context) {
        const request = context.switchToHttp().getRequest();
        const userRole = request.user.role;
        if (item && typeof item === 'object' && Array.isArray(item.questions)) {
            if (userRole === share_1.Role.STUDENT) {
                const transformedItem = { ...item };
                transformedItem.questions = transformedItem.questions.map(q => {
                    const { correct_answer, ...rest } = q;
                    return rest;
                });
                return transformedItem;
            }
        }
        return item;
    }
};
exports.ExamInterceptor = ExamInterceptor;
exports.ExamInterceptor = ExamInterceptor = __decorate([
    (0, common_1.Injectable)()
], ExamInterceptor);
//# sourceMappingURL=interceptor.js.map