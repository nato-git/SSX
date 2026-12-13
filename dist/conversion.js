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
        // 各属性にわける
        var attribute = line.split(",");
        for (var n = 0; n < attribute.length; n++) {
            for (var i = 0; i < ssxData.length; i++) {
                if (attribute[n].includes(ssxData[i][0]) && !attribute[n].includes(`${ssxData[i][0]};`)) {
                    var selectAttribute = attribute[n];
                    const classNumber = selectAttribute.indexOf(ssxData[i][0]);
                    if (selectAttribute.includes("{")) {
                        const equalNumber = selectAttribute.indexOf("=", classNumber);
                        var text = selectAttribute.split("");
                        text[equalNumber] = "";
                        selectAttribute = text.join("");
                        selectAttribute = selectAttribute.replace(ssxData[i][0], "");
                        const keys = Object.entries(ssxData[i][1]);
                        for (var j = 0; j < keys.length; j++) {
                            if (selectAttribute.includes(keys[j][0])) {
                                //ssxからcss
                                selectAttribute = selectAttribute.replace(`${keys[j][0]}`, keys[j][1]);
                            }
                        }
                    }
                    attribute[n] = selectAttribute;
                }
            }
        }
        line = attribute.join(",");
        line = line.replace(/\,/g, "").replaceAll("\n\n", "");
        return line;
    });
    const changeWords = ((line) => {
        if (line.trim() === "")
            return line;
        // ssx => css
        line = toCss(line);
        // class => .name, id => #name
        line = line.replace("CLASS ", ".").replace("ID ", "#");
        // = => :
        // head only
        line = line.replace("=", "");
        // all
        line = line.replace(/=/g, ":");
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
