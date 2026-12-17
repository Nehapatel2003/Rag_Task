const Document = require("../models/document");
const KnowledgeBase = require("../models/knowledgeBase");
const fs = require("fs");
const path = require("path");
const DocumentChunk = require("../models/documentChunk");
const processDocument = require('../rag/ingestion/documentProcessing');
const generateEmbedding = require("../rag/embeddings/embeddingGeneration");


// single upload document
const uploadDocumentController = async (req, res) => {
    try {
        const { knowledgeBaseId } = req.body;
        if (!req.file || !knowledgeBaseId) return res.status(400).json({message: "File and Knowledge Base ID are required"});
        // Check Knowledge Base
        const knowledgeBase = await KnowledgeBase.findOne({_id: knowledgeBaseId,organizationId: req.user.organizationId});
        if (!knowledgeBase) {
            fs.unlinkSync(req.file.path);
            return res.status(404).json({message: "Knowledge Base not found"});
        }
        // Save document information
        const document = await Document.create({
            organizationId: req.user.organizationId,
            knowledgeBaseId: knowledgeBaseId,
            uploadedBy: req.user.userId,
            originalName: req.file.originalname,
            storagePath: req.file.path,
            fileType: path.extname(req.file.originalname).toLowerCase(),
            fileSize: req.file.size
        });
        // Extract text and create chunks
        const result = await processDocument(req.file.path);
        const chunks = result.chunks;
        // Prepare chunk records
        const chunkDocuments = [];
        for (let i = 0; i < chunks.length; i++) {
            const embedding = await generateEmbedding(chunks[i]);
            chunkDocuments.push({
                organizationId: req.user.organizationId,
                knowledgeBaseId,
                documentId: document._id,
                chunkIndex: i,
                content: chunks[i],
                embedding: embedding
            });
        }
        await DocumentChunk.insertMany(chunkDocuments);   // Save chunks in MongoDB
        // Update document status
        document.processingStatus = "Completed";
        await document.save();
        return res.status(201).json({message: "Document uploaded and processed successfully",document: document,totalChunks: chunks.length});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Document upload and processing failed",error: error.message});
    }
};

// bulk Upload Documents 
const bulkUploadDocumentController = async (req, res) => {
    try {
        const { knowledgeBaseId } = req.body;
        if (!knowledgeBaseId) return res.status(400).json({message: "Knowledge Base ID is required"});
        if (!req.files || req.files.length === 0)return res.status(400).json({message: "Please upload documents"});
        const knowledgeBase = await KnowledgeBase.findOne({_id: knowledgeBaseId,organizationId: req.user.organizationId});
        if (!knowledgeBase) {
            req.files.forEach(file => {
                fs.unlinkSync(file.path);
            });
            return res.status(404).json({message: "Knowledge Base not found"});
        }
        // Save all documents in MongoDB
        const documents = req.files.map(file => ({
            organizationId: req.user.organizationId,
            knowledgeBaseId: knowledgeBaseId,
            uploadedBy: req.user.userId,
            originalName: file.originalname,
            storagePath: file.path,
            fileType: path.extname(file.originalname).toLowerCase(),
            fileSize: file.size
        }));
        const savedDocuments = await Document.insertMany(documents);
        let totalChunks = 0;
        // Process each uploaded document
        for (const document of savedDocuments) {
            try {
                // Extract text and create chunks
                const result = await processDocument(document.storagePath);
                const chunks = result.chunks;
                // Prepare chunk records
                const chunkDocuments = [];
                for (let i = 0; i < chunks.length; i++) {
                    const embedding = await generateEmbedding(chunks[i]);
                    chunkDocuments.push({
                        organizationId: req.user.organizationId,
                        knowledgeBaseId,
                        documentId: document._id,
                        chunkIndex: i,
                        content: chunks[i],
                        embedding: embedding
                    });
                }
                await DocumentChunk.insertMany(chunkDocuments);  // Save chunks in MongoDB
                totalChunks = totalChunks + chunks.length;
                // Update document status
                document.processingStatus = "Completed";
                await document.save();
            } catch (error) {
                console.log("Document processing error:", error.message);
                document.processingStatus = "Failed";
                await document.save();
            }
        }
        return res.status(201).json({message: "Bulk document upload and processing completed",totalDocuments: savedDocuments.length,totalChunks: totalChunks,documents: savedDocuments});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Bulk document upload failed",error: error.message});
    }
};


// 3. Get All Documents
const getAllDocumentsController = async (req, res) => {
    try {
        const documents = await Document.find({
            organizationId: req.user.organizationId
        })
        .populate("knowledgeBaseId", "knowledgeBaseName")
        .populate("uploadedBy", "name email");

        return res.status(200).json({
            message: "Documents fetched successfully",
            totalDocuments: documents.length,
            documents
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch documents",
            error: error.message
        });
    }
};


// 4. Get Document By ID
const getDocumentByIdController = async (req, res) => {
    try {
        const { id } = req.params;

        const document = await Document.findOne({
            _id: id,
            organizationId: req.user.organizationId
        })
        .populate("knowledgeBaseId", "knowledgeBaseName")
        .populate("uploadedBy", "name email");

        if (!document) {
            return res.status(404).json({
                message: "Document not found"
            });
        }

        return res.status(200).json({
            message: "Document fetched successfully",
            document
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch document",
            error: error.message
        });
    }
};


// 5. Delete Document
const deleteDocumentController = async (req, res) => {
    try {
        const { id } = req.params;

        const document = await Document.findOne({
            _id: id,
            organizationId: req.user.organizationId
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found"
            });
        }

        // Delete file from uploads folder
        if (fs.existsSync(document.storagePath)) {
            fs.unlinkSync(document.storagePath);
        }

        // Delete document from MongoDB
        await Document.findByIdAndDelete(id);

        return res.status(200).json({
            message: "Document deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete document",
            error: error.message
        });
    }
};


// 6. Preview Document
const previewDocumentController = async (req, res) => {
    try {
        const { id } = req.params;

        const document = await Document.findOne({
            _id: id,
            organizationId: req.user.organizationId
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found"
            });
        }

        if (!fs.existsSync(document.storagePath)) {
            return res.status(404).json({
                message: "Document file not found"
            });
        }

        return res.sendFile(path.resolve(document.storagePath));

    } catch (error) {
        return res.status(500).json({
            message: "Failed to preview document",
            error: error.message
        });
    }
};


// Export All Controllers
module.exports = {
    uploadDocumentController,
    bulkUploadDocumentController,
    getAllDocumentsController,
    getDocumentByIdController,
    deleteDocumentController,
    previewDocumentController
};