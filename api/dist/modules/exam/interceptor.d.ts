import { ExecutionContext } from "@nestjs/common";
import { BaseInterceptor } from "../base/interceptor";
export declare class ExamInterceptor extends BaseInterceptor {
    transform(item: any, context: ExecutionContext): any;
}
