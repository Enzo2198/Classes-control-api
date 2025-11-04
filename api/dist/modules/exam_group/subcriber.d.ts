import { BaseCascadeSubscriber } from "@/modules/base/subcriber";
import { ExamGroupEntity } from "@/modules/exam_group/entities";
export declare class ExamGroupSubscriber extends BaseCascadeSubscriber<ExamGroupEntity> {
    constructor();
    listenTo(): typeof ExamGroupEntity;
}
