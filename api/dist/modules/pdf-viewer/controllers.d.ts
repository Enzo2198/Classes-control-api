import { type FileServiceI } from "@/share";
import type { Response } from 'express';
export declare class PdfViewerController {
    private readonly fileService;
    constructor(fileService: FileServiceI);
    viewPdf(fileId: number, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    private generatePDFViewerHTML;
}
