import express, { Request, Response } from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import companyRoutes from "./routes/company";
import employeeRoutes from "./routes/employee";
import payRunRoutes from "./routes/payRun";
import paymentRoutes from "./routes/payment";
import attendanceRoutes from "./routes/attendance";
import qrCodeRoutes from "./routes/qrCode";
import leaveRoutes from "./routes/leave";
import absenceAutomationRoutes from "./routes/absenceAutomation";
import superAdminStatsRoutes from "./routes/superAdminStats";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/payruns", payRunRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/attendances", attendanceRoutes);
app.use("/api/qrcodes", qrCodeRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/absence-automation", absenceAutomationRoutes);
app.use("/api/super-admin/stats", superAdminStatsRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("🚀 Serveur Express + TypeScript prêt !");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
