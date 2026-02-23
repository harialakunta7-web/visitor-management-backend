import express from "express";
import cors from "cors";
import onboardingRoutes from "./modules/onboarding/onboarding.routes";
import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", onboardingRoutes);
app.use("/api/v1", authRoutes);
app.use("/api/v1", userRoutes);


app.get("/health", (_, res) => {
  res.json({ status: "OK" });
});

export default app;
