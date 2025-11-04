import { FileReqI } from "@/share/type/file";
export declare class FileReq implements FileReqI {
    public_id: string;
    url: string;
    original_name: string;
    file_type: string;
    size: number;
}
