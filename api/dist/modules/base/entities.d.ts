export declare class BaseEntity {
    id: number;
    created_at: Date;
    created_by: number | null;
    updated_at: Date;
    updated_by: number | null;
    deleted_at: Date;
    deleted_by: number | null;
    active: boolean;
}
