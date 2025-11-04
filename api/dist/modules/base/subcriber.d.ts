import { BaseEntity } from "@/modules/base/entities";
import { EntitySubscriberInterface, UpdateEvent } from "typeorm";
export declare abstract class BaseCascadeSubscriber<T extends BaseEntity> implements EntitySubscriberInterface<T> {
    private readonly cascades;
    protected constructor(cascades: {
        childEntity: any;
        foreignKey: string;
    }[]);
    beforeUpdate(event: UpdateEvent<T>): Promise<void>;
    private cascadeSoftDelete;
}
