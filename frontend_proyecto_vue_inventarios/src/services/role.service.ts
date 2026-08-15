import api from "./api";

export default {

    funListar(){
        return api.get("/role");
    },
    funGuardar(datos: any){
        return api.post("/role", datos);
    },
    funMostrar(id: number){
        return api.get("/role/"+id);
    },
    funModificar(id: number, datos: any){
        return api.put("/role/"+id, datos);
    },
    funEliminar(id: number){
        return api.delete("/role/"+id);
    },

    funAddPermisosRole(id: number, datos: any){
        return api.post("/role/"+id+"/asignar_permiso", datos);
    }
    
}
