const express = require("express");
const documentRouter = express.Router();

const {uploadDocumentController,bulkUploadDocumentController,getAllDocumentsController,getDocumentByIdController,deleteDocumentController,previewDocumentController} = require("../controllers/documentController");
const upload = require("../middleware/uploadMiddleware");
const {cookieToken,roleMiddleware} = require("../middleware/authMiddleware");

documentRouter.post("/api/documents/upload",cookieToken,roleMiddleware(["Knowledge Manager","Organization Admin"]),upload.single("document"),uploadDocumentController);
documentRouter.post("/api/documents/bulk-upload",cookieToken,roleMiddleware(["Knowledge Manager","Organization Admin"]),upload.array("documents",10),bulkUploadDocumentController)
// Get All Documents
documentRouter.get("/api/documents",cookieToken,roleMiddleware(["Knowledge Manager", "Organization Admin"]),getAllDocumentsController);
documentRouter.get("/api/documents/:id",cookieToken,roleMiddleware(["Knowledge Manager", "Organization Admin"]),getDocumentByIdController);
documentRouter.delete("/api/documents/:id",cookieToken,roleMiddleware(["Knowledge Manager", "Organization Admin"]),deleteDocumentController);
documentRouter.get("/api/documents/:id/preview",cookieToken,roleMiddleware(["Knowledge Manager", "Organization Admin"]),previewDocumentController);

module.exports = documentRouter;   