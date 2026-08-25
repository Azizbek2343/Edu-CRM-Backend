const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const sequelize = require("./config/database");
const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const groupRoutes = require("./routes/groupRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const authRoutes = require("./routes/authRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const setupSwagger = require("./swagger/swagger");
const authModel = require("./models/auth.model");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({ origin: "*" }));

app.use("/api", studentRoutes);
app.use("/api", teacherRoutes);
app.use("/api", groupRoutes);
app.use("/api", dashboardRoutes);
app.use("/api", authRoutes);
app.use("/api", paymentRoutes);
app.use("/api", scheduleRoutes);

setupSwagger(app);

sequelize
    .sync({ alter: true })
    .then(() => {
        console.log("Bazaga ulandi va jadvallar yangilandi");
        app.listen(PORT, '0.0.0.0', () => {
            console.log('Server ishlayapti');
            console.log(`Local: http://localhost:${PORT}/api-docs`);
        });  
    })
    .catch((err) => console.error("Baza xatosi", err));