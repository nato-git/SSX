import fs from "fs";
import path from "path";
import conversion from "./conversion";

const inputPath = path.resolve("src/index.ssx");
const outputPath = path.resolve("dist/output.css");
const sourceCode = fs.readFileSync(inputPath, "utf-8");
const cssCode = conversion(sourceCode);
fs.writeFileSync(outputPath, cssCode, "utf-8");
console.log(`変換完了: ${outputPath}`);