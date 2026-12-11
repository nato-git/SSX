import fs from "fs";
import path from "path";
import conversion from "./conversion";

const run = () => {
    const projectRoot = process.cwd();
    const inputPath = path.resolve(projectRoot, "src/index.ssx");
    const outputPath = path.resolve(projectRoot, "dist/css/index.css");
    if (!fs.existsSync(inputPath)) {
        console.error(`Input file not found: ${inputPath}`);
        process.exit(1);
    }
    const sourceCode = fs.readFileSync(inputPath, "utf-8");
    const cssCode = conversion(sourceCode);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, cssCode, "utf-8");
    console.log(`Complited: ${outputPath}`);
};

run();