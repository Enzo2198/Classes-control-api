import { BaseCascadeSubscriber } from "@/modules/base/subcriber";
import { ExamEntity } from "./entities";
export declare class ExamSubscriber extends BaseCascadeSubscriber<ExamEntity> {
    constructor();
    listenTo(): typeof ExamEntity;
}
