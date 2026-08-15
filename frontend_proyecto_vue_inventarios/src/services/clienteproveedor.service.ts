import api from "./api";

export default {

    funListar(){
        return api.get(`/clienteproveedores`);
    },
    funGuardar(datos: any){
        return api.post(`/clienteproveedores`, datos);
    },
    funMostrar(id: number){
        return api.get(`/clienteproveedores/${id}`);
    },
    funModificar(id: number, datos: any){
        return api.put(`/clienteproveedores/${id}`, datos);
    },
    funEliminar(id: number){
        return api.delete(`/clienteproveedores/${id}`);
    },
    
}
