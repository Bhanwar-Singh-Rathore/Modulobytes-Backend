import express from "express";
import cors from "cors";
import jobRoutes from "./routes/jobRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import subscribeRoutes from "./routes/subscribeRoutes.js";
import signup from "./routes/userRoutes.js";
import companyDetialRoutes from "./routes/companyDetailRoutes.js";
import jobApplicationRoutes from "./routes/jobApplicationRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";


const app = express();
app.use(cors());
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/v1", jobRoutes);
app.use("/api/v1", contactRoutes);
app.use("/api/v1", subscribeRoutes);
app.use("/api/v1", signup);
app.use('/api/v1',companyDetialRoutes)
app.use('/api/v1',jobApplicationRoutes)
app.use('/api/v1/',teamRoutes)
app.use("/api/v1", dashboardRoutes);
app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
