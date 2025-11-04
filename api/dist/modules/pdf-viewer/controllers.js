"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfViewerController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const share_1 = require("../../share");
const guards_1 = require("../../guards");
let PdfViewerController = class PdfViewerController {
    fileService;
    constructor(fileService) {
        this.fileService = fileService;
    }
    async viewPdf(fileId, res) {
        const file = await this.fileService.findOne(fileId);
        if (!file || file.file_type !== 'pdf') {
            return res.status(404).send('Pdf not found');
        }
        const htmlContent = this.generatePDFViewerHTML(file.url);
        res.setHeader('Content-Type', 'text/plain');
        res.removeHeader('X-Frame-Options');
        res.send(htmlContent);
    }
    generatePDFViewerHTML(pdfUrl) {
        return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>PDF Viewer</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { height: 100vh; overflow: hidden; }
          #pdf-viewer { width: 100%; height: 100%; border: none; }
        </style>
      </head>
      <body>
        <iframe id="pdf-viewer"
          src="https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(pdfUrl)}"
          allowfullscreen></iframe>
      </body>
      </html>
    `;
    }
};
exports.PdfViewerController = PdfViewerController;
__decorate([
    (0, common_1.Get)(':fileId'),
    __param(0, (0, common_1.Param)('fileId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PdfViewerController.prototype, "viewPdf", null);
exports.PdfViewerController = PdfViewerController = __decorate([
    (0, swagger_1.ApiTags)('Pdf Viewer'),
    (0, common_1.Controller)('pdf-viewer'),
    (0, common_1.UseGuards)(guards_1.AuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Inject)(share_1.FileServiceToken)),
    __metadata("design:paramtypes", [Object])
], PdfViewerController);
//# sourceMappingURL=controllers.js.map