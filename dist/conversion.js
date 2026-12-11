"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ssx_json_1 = __importDefault(require("./ssx.json"));
const conversion = (sourceCode) => {
    sourceCode = sourceCode.replace(/\r?\n/g, "");
    // クラスごとに分ける
    const lines = sourceCode.split("]");
    // ssxとcssの対応表
    const ssxData = Object.entries(ssx_json_1.default);
    const toCss = ((line) => {
        for (var i = 0; i < ssxData.length; i++) {
            if (line.includes(ssxData[i][0])) {
                // 各属性の番号に最も近いコロンを削除
                const classNumber = line.indexOf(ssxData[i][0]);
                const colonNumber = line.indexOf(":", classNumber);
                var text = line.split("");
                text[colonNumber] = "";
                line = text.join("");
                line = line.replace(ssxData[i][0], "");
                const keys = Object.entries(ssxData[i][1]);
                for (var j = 0; j < keys.length; j++) {
                    if (line.includes(keys[j][0])) {
                        // ssxからcss
                        line = line.replace(` ${keys[j][0]} `, keys[j][1]);
                    }
                }
            }
        }
        line = line.replace(/\,/g, "").replace(/\ /g, "");
        return line;
    });
    const changeWords = ((line) => {
        if (line.trim() === "")
            return line;
        // class => .name, id => #name
        line = line.replace("class ", ".").replace("id ", "#");
        // = => :
        // head only
        line = line.replace("=", "");
        // all
        line = line.replace(/=/g, ":");
        // ssx => css
        line = toCss(line);
        // ; => ;\n
        line = line.replace(/\;/g, ";\n ");
        // delete {}
        line = line.replace(/\{/g, "").replace(/\}/g, "");
        line += "]";
        // [] => {}
        line = line.replace(/\[/g, "{\n ").replaceAll(" ]", "}\n");
        return line;
    });
    const rows = lines.map((line) => {
        line = changeWords(line);
        return line.trim();
    });
    const text = rows.join("\r\n\n");
    return text;
};
exports.default = conversion;
