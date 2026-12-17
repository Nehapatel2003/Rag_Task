const extractText = require("./textExtraction");
const textChunking = require("../chunking/textChunking");

const processDocument = async (filePath) => {
    try {

        // Extract text from document
        const extractedText = await extractText(filePath);

        if (!extractedText || extractedText.trim() === "") {
            throw new Error("No text found in document");
        }

        // Divide extracted text into chunks
        const chunks = textChunking(extractedText);
        return {extractedText,chunks};
    } catch (error) {
        throw new Error("Document processing failed: " + error.message);
    }
};

module.exports = processDocument;