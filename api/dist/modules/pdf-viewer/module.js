"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfViewerModule = void 0;
const common_1 = require("@nestjs/common");
const controllers_1 = require("./controllers");
const module_1 = require("../file/module");
const module_2 = require("../user/module");
const module_3 = require("../auth/module");
let PdfViewerModule = class PdfViewerModule {
};
exports.PdfViewerModule = PdfViewerModule;
exports.PdfViewerModule = PdfViewerModule = __decorate([
    (0, common_1.Module)({
        imports: [module_1.FileModule, module_2.UserModule, module_3.AuthModule],
        controllers: [controllers_1.PdfViewerController]
    })
], PdfViewerModule);
//# sourceMappingURL=module.js.map