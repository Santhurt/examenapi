import express from "express";
import { config } from "dotenv";
import cors from "cors";
import morgan from "morgan";
import router from "./modules/proovedor/proveedor.router.js";

config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"))

const PORT = process.env.PORT || 8000;

app.use("/api", router)

app.listen(PORT, () => {
    console.log("API en : " + PORT);
})
