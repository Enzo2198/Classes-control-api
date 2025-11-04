import { ClassEntity } from "@/modules/class/entities";
import { BaseEntity } from "@/modules/base/entities";
export declare class ExamGroupEntity extends BaseEntity {
    name: string;
    class_id: number;
    start_time: Date;
    await_time: number;
    is_once: boolean;
    is_save_local: boolean;
    class: ClassEntity;
}
