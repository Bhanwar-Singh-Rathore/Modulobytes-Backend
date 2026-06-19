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
import blogRoutes from "./routes/blogRoutes.js";


const app = express();
app.use(cors());
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

app.use("/api/v1", jobRoutes);
app.use("/api/v1", contactRoutes);
app.use("/api/v1", subscribeRoutes);
app.use("/api/v1", signup);
app.use('/api/v1', companyDetialRoutes)
app.use('/api/v1', jobApplicationRoutes)
app.use('/api/v1/', teamRoutes)
app.use("/api/v1", dashboardRoutes);
app.use("/api/v1", blogRoutes);
app.get("/", (req, res) => {
  res.send("API Running");
});

app.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'File too large. Maximum limit is 100MB.'
    });
  }

  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
