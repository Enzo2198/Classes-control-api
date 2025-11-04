import { BaseEntity } from "@/modules/base/entities";
import { UserEntity } from "@/modules/user/entities";
import { ExamEntity } from "@/modules/exam/entities";
export declare class FileEntity extends BaseEntity {
    public_id: string;
    url: string;
    viewable_url: string;
    original_name: string;
    file_type: string;
    size: number;
    user: UserEntity;
    exam: ExamEntity;
}
