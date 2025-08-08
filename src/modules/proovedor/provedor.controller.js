import { Proveedor } from "./proveedor.model.js";

export async function traerProveedores(req, res) {
    try {
        const proveedores = await Proveedor.getAll();
        return res.status(200).json({
            success: true,
            data: proveedores,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export async function crearProveedor(req, res) {
    try {
        const data = req.body;
        const result = await Proveedor.create(data);
        return res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export async function traerPorApellido(req, res) {
    try {
        const apellido = req.params.apellido;
        const proveedor = await Proveedor.findByApellido(apellido);
        return res.status(200).json({
            success: true,
            data: proveedor,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export async function actualizarProveedor(req, res) {
    try {
        const data = req.body;
        const id = req.params.identificacion
        const result = await Proveedor.update(id, data);
        return res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}


export async function eliminarProveedor(req, res) {
    try {
        const id = req.params.identificacion
        const result = await Proveedor.delete(id);

        return res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

