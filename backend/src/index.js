const path =  require('path')
require('dotenv').config({path:path.join(__dirname, './.env')})
const cookieParser = require('cookie-parser');

const express = require('express');
const app = express();
app.use(express.json());
app.use(cookieParser());

const cors = require("cors");
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

const connection = require('./config/dbConnection')


const authRouter = require('./routes/authRoutes')
app.use("/api/auth",authRouter)

const organizationRouter = require("./routes/organizationRoutes");
app.use("/",organizationRouter)

const userRouter = require("./routes/userRoutes")
app.use("/",userRouter)

const departmentRouter = require("./routes/departmentRoutes")
app.use("/",departmentRouter)

const knowledgeBaseRouter = require("./routes/knowledgeBaseRoutes");
app.use("/", knowledgeBaseRouter);

const analyticsRouter = require('./routes/analyticsRoutes');
app.use("/",analyticsRouter)

const documentRouter = require("./routes/documentRoutes");
app.use("/", documentRouter);

const queryRouter = require("./routes/queryRoutes");
app.use("/", queryRouter);

const conversationRouter = require("./routes/conversationRoutes");
app.use("/",conversationRouter)

app.listen(process.env.PORT,() =>{
    console.log("server is running on port",process.env.PORT)
})


