import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./swagger/swagger.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN
}))

app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(cookieParser())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));



import userRouter  from "./routes/user.routes.js";
import adminRouter  from "./routes/admin.routes.js";
import financeRecordsRouter  from "./routes/finance_records.routes.js";
import summaryRouter  from "./routes/summary.routes.js";

app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/records", financeRecordsRouter);
app.use("/api/v1/summary", summaryRouter);



export {app}