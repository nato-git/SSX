import fs from "fs";
import path from "path";
import json from "./ssx.json";

const conversion = (sourceCode: string) => {
    sourceCode = sourceCode.replace(/\r?\n/g, "");
    // クラスごとに分ける
    const lines: string[] = sourceCode.split("]");
    // ssxとcssの対応表
    const ssxData = Object.entries(json);
    const toCss = ((line: string) => {
        for(var i=0; i<ssxData.length; i++){
            if(line.includes(ssxData[i][0])){
                // 各属性の番号に最も近いコロンを削除
                const classNumber = line.indexOf(ssxData[i][0]);
                const colonNumber = line.indexOf(":", classNumber);
                var text = line.split("");
                text[colonNumber] = "";
                line = text.join("");
                line = line.replace(ssxData[i][0], "").replace(/\ /g,"");
                const keys = Object.entries(ssxData[i][1]);
                for(var j=0; j<keys.length; j++){
                    if(line.includes(keys[j][0])){
                        // ssxからcss
                        line = line.replace(keys[j][0], `${keys[j][1]}`);
                    }
                }
            }
        }
        line = line.replace(/\,/g, "");
        return line;
    }); 
    const changeWords = ((line: string) => {
        if(line.trim() === "") return line;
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
        return line
    });
    const rows: string[] = lines.map((line) => {
        line = changeWords(line);
        return line.trim();
    });
    
    const text: string = rows.join("\r\n\n");
    return text;
};

export default conversion;