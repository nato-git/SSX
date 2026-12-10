const conversion = (sourceCode: string) => {
    sourceCode = sourceCode.replace(/\n/g, "");
    const lines = sourceCode.split("]");
    var text = "";
    for (var i=0; i<lines.length; i++) {
        text += lines[i] + "],";
    }
    console.log(text);
    return text
};

export default conversion;