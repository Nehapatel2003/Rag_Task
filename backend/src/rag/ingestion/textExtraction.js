const fs = require('fs');
const path =  require('path');
const pdf = require('pdf-parse');
const mammoth =  require('mammoth');
const csv = require('csv-parser');

const extractText = async (filePath) =>{
    const extension = path.extname(filePath).toLowerCase();

    if(extension === '.pdf'){
        const data = fs.readFileSync(filePath);          // PDF file
        const result = await pdf(data);
        return result.text;
    }

    else if(extension === ".docx"){
        const result = await mammoth.extractRawText({path:filePath})   // DOCX file
        return result.value;
    }

    else if(extension === ".txt"){
        const text = fs.readFileSync(filePath, "utf-8");   // TEXT file
        return text;
    }

    else if (extension === ".md"){
        const text = fs.readFileSync(filePath, "utf-8"); // MD file
        return text;
    }

    else if(extension === ".csv"){
        return new Promise((resolve, reject) => {
            let text = "";
            fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) =>{
                text += Object.values(row).join(" ") + "\n";
            })
            .on("end", ()=>{
                resolve(text);
            })
            .on("error", (error) =>{
                reject(error);
            });
        });
    }

    else{
        throw new Error("Unsupported file type.")
    }

};

module.exports = extractText; 