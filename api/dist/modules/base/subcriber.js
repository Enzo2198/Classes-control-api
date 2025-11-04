"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseCascadeSubscriber = void 0;
class BaseCascadeSubscriber {
    cascades;
    constructor(cascades) {
        this.cascades = cascades;
    }
    async beforeUpdate(event) {
        if (!event.entity || !event.databaseEntity)
            return;
        const entity = event.entity;
        const dbEntity = event.databaseEntity;
        const isSoftDeleted = (!dbEntity.deleted_at && !!entity.deleted_at) ||
            (dbEntity.active && !entity.active);
        if (!isSoftDeleted)
            return;
        const delete_by = entity.deleted_by ?? null;
        await this.cascadeSoftDelete(delete_by, entity, event.manager);
    }
    async cascadeSoftDelete(deleted_by, parent, manager) {
        const now = new Date();
        const cascadeKey = `__inCascade_${parent.constructor.name}`;
        if (manager[cascadeKey])
            return;
        manager[cascadeKey] = true;
        try {
            for (const cascade of this.cascades) {
                const repo = manager.getRepository(cascade.childEntity);
                const children = await repo.find({
                    where: {
                        [cascade.foreignKey]: parent.id,
                        active: true,
                        deleted_at: null,
                    }
                });
                if (!children.length)
                    continue;
                console.debug(`[CascadeSoftDelete] ${cascade.childEntity.name} ← ${parent.constructor.name}: ${children.length}`);
                for (const child of children) {
                    child.deleted_by = deleted_by;
                    child.deleted_at = now;
                    child.active = false;
                    child.updated_by = deleted_by;
                    child.updated_at = now;
                }
                await repo.save(children, { transaction: false });
            }
        }
        finally {
            delete manager[cascadeKey];
        }
    }
}
exports.BaseCascadeSubscriber = BaseCascadeSubscriber;
//# sourceMappingURL=subcriber.js.map