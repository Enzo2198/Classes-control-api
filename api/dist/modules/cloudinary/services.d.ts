import { UploadApiResponse } from 'cloudinary';
export declare class CloudinaryService {
    private getResourceType;
    uploadFile(file: Express.Multer.File): Promise<UploadApiResponse>;
}
