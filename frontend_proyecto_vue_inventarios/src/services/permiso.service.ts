import api from "./api";

export default {

    funListar(){
        return api.get("/permiso");
    },
    funGuardar(datos: any){
        return api.post("/permiso", datos);
    },
    funMostrar(id: number){
        return api.get("/permiso/"+id);
    },
    funModificar(id: number, datos: any){
        return api.put("/permiso/"+id, datos);
    },
    funEliminar(id: number){
        return api.delete("/permiso/"+id);
    },
    
}
