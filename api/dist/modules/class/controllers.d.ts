import * as share from "@/share";
import { ClassReq } from "@/modules/class/dtos";
export declare class ClassController {
    private readonly classService;
    constructor(classService: share.ClassServiceI);
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    create(data: ClassReq): Promise<share.ClassI>;
    update(id: number, data: ClassReq): Promise<any>;
    delete(id: number): Promise<{
        msg: string;
    }>;
}
