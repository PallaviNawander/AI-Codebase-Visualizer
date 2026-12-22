export const getFileTypeStats = (tree) => {
    const fileTypes = {};

    for(const item of tree){

        if(item.type !== "blob"){
            continue;
        }

        const fileName = item.path.split("/").pop();

        const lastDotIndex = fileName.lastIndexOf(".");

        if(lastDotIndex <= 0 || lastDotIndex === fileName.length - 1){
            fileTypes["no extension"] = (fileTypes["no extension"] || 0) +1;
            continue;
        }

        const extension = fileName.slice(lastDotIndex+1).toLowerCase();
        fileTypes[extension]= (fileTypes[extension] || 0)+1;
    }
    return fileTypes;
};

const extensionToLanguage = {
    js: "JavaScript",
    jsx: "JavaScript",
    mjs: "JavaScript",
    cjs: "JavaScript",

    ts: "TypeScript",
    tsx: "TypeScript",

    py: "Python",
    java: "Java",
    cpp: "C++",
    cc: "C++",
    cxx: "C++",
    c:"C",
    h: "C/C++",
    hpp: "C++",

    html: "HTML",
    css: "CSS",
    scss: "SCSS",
    json: "JSON",
    xml: "XML",

    go: "Go",
    rs: "Rust",
    rb: "Ruby",
    php: "PHP",
    swift: "Swift",
    kt: "Kotlin",
    dart: "Dart",
    sql: "SQL",

    sh: "Shell",
    bash: "Shell",
    yml: "YAML",
    yaml: "YAML",
    md: "markdown"
};

export const getLanguageStats = (tree) => {
    const languages = {};
    
    for(const item of tree) {
        if(item.type != "blob"){
            continue;
        }

        const fileName = item.path.split("/").pop();

        const lastDotIndex = fileName.lastIndexOf(".");

        if(lastDotIndex <= 0){
            continue;
        }

        const extension = fileName.slice(lastDotIndex+1).toLowerCase();

        const language = extensionToLanguage[extension];

        if(!language){
            continue;
        }

        languages[language] = (languages[language] || 0)+1;

    }
    return languages;
}

export const getLanguagePercentages = (languages) => {
    const total = Object.values(languages).reduce(
        (sum, count) => sum + count, 0 );

    if(total == 0) {
        return {};
    }
    
    const percentages = {};

    for(const language in languages) {
        percentages[language] = Number((languages[language] / total) * 100).toFixed(2);
    }

    return percentages;
}


