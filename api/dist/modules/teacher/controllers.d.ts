import { TeacherReq } from "@/modules/teacher/dtos";
import type { FileServiceI, TeacherServiceI } from "@/share";
export declare class TeacherController {
    private teacherService;
    private readonly fileService;
    constructor(teacherService: TeacherServiceI, fileService: FileServiceI);
    FindAll(): Promise<import("@/share").TeacherResI[]>;
    findOne(id: number): Promise<import("@/share").TeacherResI>;
    updateOne(id: number, data: TeacherReq, file: Express.Multer.File): Promise<import("@/share").TeacherResI>;
    delete(id: number): Promise<{
        msg: string;
    }>;
}
