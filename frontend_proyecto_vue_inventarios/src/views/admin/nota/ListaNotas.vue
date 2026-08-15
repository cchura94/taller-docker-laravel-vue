<template>
    
    <div class="w-full">
        <DataTable :value="notas">
            <Column field="fecha" header="Fecha" />
            <Column field="tipo_nota" header="TIPO" />
            <Column header="ATENDIDO POR">
                <template #body="{ data }">
                    <div>
                    
                            <div class="flex justify-between">
                                <span class="text-gray-900">{{ data.user.name }}</span>
                            </div>
                    </div>

                </template>
            </Column>
            <Column field="clienteproveedor" header="CLIENTE/PROVEEDOR">
                <template #body="{ data }">
                    <div>
                    
                        <div class="p-6 space-y-4">
                        <span class="text-gray-900">{{ data.clienteproveedor.razon_social }}</span>
                            

                        </div>
                    </div>

                </template>
            </Column>
            <Column field="movimientos" header="Movimientos">
                <template #body="{ data }">
                    <div>
                        <div class="p-6 space-y-4">
                            <div class="flex justify-between border-b">
                                        <Button @click="funDescargarPDF(data.id)">Descargar Recibo PDF</Button>
                                        <Button @click="funVerMovimiento(data.movimientos)">ver movimientos</Button>
                            </div>
                        </div>
                    </div>

                </template>
            </Column>
        </DataTable>

         <Dialog v-model:visible="visibleDialog" modal header="Movimientos" :style="{ width: '34rem' }">
           <div>
            <DataTable :value="movimiento">
                                <Column field="nombre" header="Almacen" />
                                <Column field="pivot.cantidad" header="Cantidad" />
                                <Column field="pivot.producto_id" header="Producto" />
                            </DataTable>
            </div>
            <template #footer>
                <Button severity="secondary" variant="outlined" @click="visibleDialog = false">Cancel</Button>
            </template>
        </Dialog>
    </div>

    <pre>{{ notas }}</pre>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import notaService from '../../../services/nota.service';

const notas = ref([]);
const visibleDialog = ref(false)
const movimiento = ref([]);


onMounted(() => {
    funListarNotas();
})

async function funListarNotas(){
    const {data}= await notaService.listar();
    notas.value = data.data
}

function funVerMovimiento(datos: any){
    visibleDialog.value = true;
    movimiento.value = datos
}

async function funDescargarPDF(id: number){
    const res = await notaService.generarDatos(id)


        const url = window.URL.createObjectURL(
            new Blob([res.data], {type: "application/pdf"})
        );

        const link = document.createElement("a");
        link.href = url;
        link.download = `recibo-${id}.pdf`;
        document.body.appendChild(link);
        link.click();

        link.remove();
        window.URL.revokeObjectURL(url);
}
</script>