import { BaseCascadeSubscriber } from "@/modules/base/subcriber";
import { QuestionEntity } from "./entities";
export declare class QuestionSubscriber extends BaseCascadeSubscriber<QuestionEntity> {
    constructor();
    listenTo(): typeof QuestionEntity;
}
