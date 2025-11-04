import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
export declare abstract class BaseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): import("rxjs").Observable<any>;
    private processData;
    abstract transform(item: any, context: ExecutionContext): any;
}
