import { BaseService } from "@/modules/base/services";
import { FileEntity } from "@/modules/file/entities";
import { FileReqI, FileResI } from "@/share/type/file";
import { FileServiceI } from "@/share";
import { ClsService } from "nestjs-cls";
import { CloudinaryService } from "@/modules/cloudinary/services";
import { Repository } from "typeorm";
export declare class FileService extends BaseService<FileEntity, FileReqI, FileResI> implements FileServiceI {
    protected readonly cls: ClsService;
    private readonly cloudinaryService;
    protected readonly repository: Repository<FileEntity>;
    constructor(cls: ClsService, cloudinaryService: CloudinaryService, repository: Repository<FileEntity>);
    private getFileTypeFromMimeType;
    uploadAndCreateFile(file: Express.Multer.File): Promise<FileResI>;
    private generateViewableUrl;
}
