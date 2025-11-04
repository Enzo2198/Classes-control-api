import { BaseCascadeSubscriber } from "@/modules/base/subcriber";
import { ClassEntity } from "@/modules/class/entities";
export declare class ClassSubscriber extends BaseCascadeSubscriber<ClassEntity> {
    constructor();
    listenTo(): Function | string;
}
