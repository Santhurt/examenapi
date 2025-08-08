import express from "express"
import { actualizarProveedor, crearProveedor, eliminarProveedor, traerPorApellido, traerProveedores} from "./provedor.controller.js";

const router = express.Router();

router.get("/proveedor", traerProveedores);
router.get("/proveedor/:apellido", traerPorApellido);
router.post("/proveedor", crearProveedor);
router.put("/proveedor/:identificacion", actualizarProveedor);
router.delete("/proveedor/:identificacion", eliminarProveedor);


export default router;
