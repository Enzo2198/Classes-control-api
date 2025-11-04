import { FileValidator } from "@nestjs/common";
export declare class MultiFileType extends FileValidator<{
    fileTypes: string[];
}> {
    constructor(options: {
        fileTypes: string[];
    });
    isValid(file?: Express.Multer.File): boolean | Promise<boolean>;
    buildErrorMessage(): string;
}
