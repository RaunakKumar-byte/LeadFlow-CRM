import cors from "cors";
import "dotenv/config";
import express from "express";
import prisma from "./config/db.js";




import customerRoutes from "./routes/customerRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());
app.use(express.json());
app.use("/api/customers", customerRoutes);
app.use("/api/leads", leadRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "LeadFlow CRM API is running!"
  });
});

app.get("/api/health", async (req, res) => {
  try {
    await prisma.$connect();

    res.json({
      success: true,
      database: "Connected to Neon PostgreSQL"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      database: "Connection failed"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});