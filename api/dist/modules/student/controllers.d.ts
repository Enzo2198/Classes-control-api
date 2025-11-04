import { StudentReq } from "@/modules/student/dtos";
import type { FileServiceI, StudentServiceI } from "@/share";
export declare class StudentController {
    private studentService;
    private readonly fileService;
    constructor(studentService: StudentServiceI, fileService: FileServiceI);
    findAll(): Promise<import("@/share").StudentResI[]>;
    findOne(id: number): Promise<import("@/share").StudentResI>;
    updateOne(id: number, data: StudentReq, file: Express.Multer.File): Promise<import("@/share").StudentResI>;
    delete(id: number): Promise<{
        msg: string;
    }>;
}
