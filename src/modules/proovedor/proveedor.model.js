import dbconn from "../../config/config.js";
export const Proveedor = {
    getAll: async () => {
        const [rows] = await dbconn.query(
            "select * from proveedor order by apellido asc",
        );
        return rows;
    },
    create: async (data) => {
        const [result] = await dbconn.query("insert into proveedor set ?", [
            data,
        ]);
        return result;
    },
    delete: async (id) => {
        const [result] = await dbconn.query(
            "delete from proveedor where identificacion = ?",
            [id],
        );
        return result;
    },
    findByApellido: async (apellido) => {
        const [rows] = await dbconn.query(
            "select * from proveedor where apellido = ?",
            [apellido],
        );
        return rows[0];
    },
    update: async (id, data) => {
        const [result] = await dbconn.query(
            "update proveedor set ? where identificacion = ?",
            [data, id],
        );
        return result;
    },
};
