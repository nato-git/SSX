"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const conversion_1 = __importDefault(require("./conversion"));
const run = () => {
    const projectRoot = process.cwd();
    const inputPath = path_1.default.resolve(projectRoot, "src/index.ssx");
    const outputPath = path_1.default.resolve(projectRoot, "dist/css/index.css");
    if (!fs_1.default.existsSync(inputPath)) {
        console.error(`Input file not found: ${inputPath}`);
        process.exit(1);
    }
    const sourceCode = fs_1.default.readFileSync(inputPath, "utf-8");
    const cssCode = (0, conversion_1.default)(sourceCode);
    fs_1.default.mkdirSync(path_1.default.dirname(outputPath), { recursive: true });
    fs_1.default.writeFileSync(outputPath, cssCode, "utf-8");
    console.log(`Complited: ${outputPath}`);
};
run();
