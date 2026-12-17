# Enterprise AI Knowledge Assistant

An AI-powered knowledge management platform that helps employees ask
questions about company documents and receive answers based on the
information stored in their organization's knowledge bases.

The project uses a React frontend, an Express.js backend, MongoDB, and a
Retrieval-Augmented Generation (RAG) workflow.

------------------------------------------------------------------------

## 1. What does this project do?

Organizations can manage users, create knowledge bases, upload company
documents, and let employees ask questions about those documents.

Instead of searching through many PDF files manually, an employee can
ask a question in the AI chatbot. The backend searches the relevant
document content and generates an answer with source references.

### Main features

-   Login and role-based access.
-   Organization management.
-   User management.
-   Knowledge base creation and management.
-   Single and bulk document uploads.
-   Document text extraction and chunking.
-   Gemini-based embeddings.
-   MongoDB Atlas Vector Search.
-   AI question answering using the RAG pipeline.
-   Source references in chatbot answers.

> Chat history is planned for a later phase and is not included as a
> completed feature yet.

------------------------------------------------------------------------

## 2. User roles

The application has four roles:

  -----------------------------------------------------------------------
  Role                                Main access
  ----------------------------------- -----------------------------------
  Super Admin                         Manage and view organizations.

  Organization Admin                  Manage organization users,
                                      knowledge bases, and documents.

  Knowledge Manager                   Work with knowledge bases and
                                      documents where permitted by the
                                      backend.

  Employee                            Ask questions using the AI chatbot.
  -----------------------------------------------------------------------

Access is controlled by the backend. The frontend hides or displays menu
items based on the logged-in user's role, but backend authorization
remains the actual security check.

------------------------------------------------------------------------

## 3. Technology used

### Frontend

-   React
-   Vite
-   React Router
-   Zustand
-   Axios
-   Tailwind CSS
-   Lucide React
-   React Toastify

### Backend

-   Node.js
-   Express.js
-   MongoDB Atlas
-   Mongoose
-   JWT authentication
-   Multer for file uploads
-   PDF, DOCX, TXT, CSV and Markdown text extraction
-   Google Gemini for embeddings and answer generation
-   MongoDB Atlas Vector Search

------------------------------------------------------------------------

## 4. Project folder structure

Keep the frontend and backend as separate folders:

``` text
enterprise-rag-platform/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── rag/
│   │   │   ├── ingestion/
│   │   │   ├── chunking/
│   │   │   ├── embeddings/
│   │   │   ├── retrieval/
│   │   │   ├── reranking/
│   │   │   └── generation/
│   │   ├── queues/
│   │   ├── utils/
│   │   └── index.js
│   ├── uploads/
│   └── package.json
│
└── enterprise-ai-frontend/
    ├── src/
    │   ├── components/
    │   ├── config/
    │   ├── pages/
    │   ├── routes/
    │   ├── store/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

The exact files inside each folder may grow as new features are added.
Keep the existing project structure when adding features.

------------------------------------------------------------------------

## 5. Requirements

Install the following before running the project:

-   Node.js and npm
-   MongoDB Atlas account and a database
-   Google Gemini API key
-   A code editor such as Visual Studio Code

You need a MongoDB Atlas Vector Search index for the document embeddings
used by the RAG retrieval process.

------------------------------------------------------------------------

## 6. Backend setup

Open a terminal in the backend folder:

``` bash
cd backend
npm install
```

Create or update the backend environment file at the location already
used by the backend configuration (`backend/src/.env` in the current
project).

Add your own configuration values. For example:

``` env
PORT=8000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_KEY=your_jwt_secret
```

**Important:** These are example variable names. Check the existing
backend code and `.env` file for the exact variable names your project
reads. Do not replace working configuration names blindly.

Start the backend using the script defined in `backend/package.json`.
Commonly, this is:

``` bash
npm run dev
```

If your project does not have a `dev` script, check the `scripts`
section of `package.json` and use the available start command.

The backend currently runs on:

``` text
http://localhost:8000
```

------------------------------------------------------------------------

## 7. Frontend setup

Open another terminal in the frontend folder:

``` bash
cd enterprise-ai-frontend
npm install
npm run dev
```

Open the local frontend address:

``` text
http://localhost:5173
```

The frontend communicates with the backend at `http://localhost:8000`.
Authentication requests use credentials so the browser can send the
login cookies.

If your backend or frontend ports change, update the relevant frontend
API configuration and backend CORS settings.

------------------------------------------------------------------------

## 8. How the RAG chatbot works

The RAG workflow can be understood in these simple steps:

1.  An authorized user uploads a document to a knowledge base.
2.  The backend extracts readable text from the document.
3.  The extracted text is divided into smaller pieces called chunks.
4.  Gemini generates an embedding for each chunk.
5.  The backend stores the chunks and embeddings in MongoDB.
6.  An employee submits a question through the chatbot.
7.  The backend identifies the relevant knowledge base for the question.
8.  The question is converted into an embedding.
9.  MongoDB Atlas Vector Search finds relevant document chunks.
10. Gemini uses the retrieved context to generate an answer.
11. The API returns the answer and available source references to the
    frontend.

This approach helps the AI answer using the organization's uploaded
information rather than relying only on general model knowledge.

------------------------------------------------------------------------

## 9. Important API routes

The following are the main routes used by the current frontend
integration. Check the backend route files if you change any endpoint.

  Feature                 Method   Endpoint
  ----------------------- -------- ------------------------------
  Login                   POST     `/api/auth/login`
  Current user            GET      `/api/auth/me`
  Logout                  POST     `/api/auth/logout`
  Organizations           GET      `/api/organizations`
  Users                   GET      `/api/users`
  Create user             POST     `/api/users`
  Update user             PUT      `/api/users/:id`
  Delete user             DELETE   `/api/users/:id`
  Knowledge bases         GET      `/api/knowledge-bases`
  Create knowledge base   POST     `/api/knowledge-bases`
  Delete knowledge base   DELETE   `/api/knowledge-bases/:id`
  Upload document         POST     `/api/documents/upload`
  Bulk upload             POST     `/api/documents/bulk-upload`
  List documents          GET      `/api/documents`
  Delete document         DELETE   `/api/documents/:id`
  Ask a question          POST     `/api/query`
  Analytics               GET      `/api/analytics`

For document uploads, use `FormData`. A single upload uses the
`document` field and `knowledgeBaseId`. A bulk upload uses the
`documents` field and `knowledgeBaseId`.

The chatbot sends the question to the query endpoint. The backend
handles knowledge base selection in the RAG workflow.

------------------------------------------------------------------------

## 10. Important notes

-   Do not upload `.env` files, API keys, passwords, or database
    credentials to GitHub.
-   Keep the backend running while using the frontend.
-   Make sure MongoDB Atlas is reachable from your network.
-   Make sure the Atlas Vector Search index name and embedding
    dimensions match the backend retrieval code.
-   Use test accounts and test documents while developing.
-   Do not rely on frontend role checks alone to protect data; enforce
    permissions in backend middleware and controllers.
-   Chat history is a planned enhancement, not a currently completed
    feature.

------------------------------------------------------------------------

## 11. Current project status

The main application flow is working:

-   Authentication and role-based navigation.
-   Organization and user management.
-   Knowledge base management.
-   Document upload and processing.
-   RAG-based question answering.
-   Source references in AI responses.

Further improvements can be added in later phases, including persistent
chat history, conversation management, and additional analytics.

------------------------------------------------------------------------

## 12. For developers

When continuing development:

1.  Check the existing route and controller before adding a new API.
2.  Reuse existing frontend pages and components where possible.
3.  Keep the current folder structure consistent.
4.  Test the backend API before connecting a frontend page.
5.  Test each role separately to verify permissions.
6.  Keep code simple and easy to maintain.

**Project:** Enterprise AI Knowledge Assistant\
**Architecture:** React + Express + MongoDB + RAG
