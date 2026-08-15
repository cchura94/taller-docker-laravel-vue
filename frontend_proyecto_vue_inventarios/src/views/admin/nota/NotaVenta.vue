<template>
  <div class="grid grid-cols-1 md:grid-cols-5 gap-2 p-1">
    <div class="col-span-3 bg-white p-1 rounded-lg shadow-md">
      <Toolbar class="mb-6">
        <template #start>
          <Select
            v-model="sucursal_id"
            :options="sucursales"
            optionLabel="nombre"
            optionValue="id"
            placeholder="Seleccione una Sucursal"
            class="w-full md:w-56"
            @change="funGetAlmacenes()"
          />
          <Select
            v-model="selectedAlmacen"
            :options="almacenes"
            optionLabel="nombre"
            optionValue="id"
            placeholder="Seleccione un Almacen"
            class="w-full md:w-56"
            @change="funListarProductos()"
          />
        </template>

        <template #end> </template>
      </Toolbar>

      <DataTable
        ref="dt"
        lazy
        :loading="cargando"
        :totalRecords="totalRecords"
        @page="onPage($event)"
        :value="productos"
        dataKey="id"
        :paginator="true"
        :rows="10"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        :rowsPerPageOptions="[5, 10, 25]"
        currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} productos"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Gestión Productos</h4>
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText
                placeholder="Buscar..."
                v-model="buscar"
                @keyup.enter="funListarProductos()"
              />
            </IconField>
          </div>
        </template>

        <Column
          field="id"
          header="ID"
          sortable
          style="min-width: 1rem"
        ></Column>
        <Column
          field="nombre"
          header="NOMBRE"
          sortable
          style="min-width: 4rem"
        ></Column>
        <Column header="Imagen">
          <template #body="slotProps">
            <Image
              v-if="slotProps.data.imagen"
              :src="`https://backinventarios.blumbit.net/${slotProps.data.imagen}`"
              :alt="slotProps.data.image"
              class="rounded"
              style="width: 64px"
              preview
            />
          </template>
        </Column>
        <Column
          field="precio_venta_actual"
          header="Precio"
          sortable
          style="min-width: 2rem"
        >
          <template #body="slotProps">
            {{ formatCurrency(slotProps.data.precio_venta_actual) }}
          </template>
        </Column>
        <Column
          field="categoria.nombre"
          header="Categoria"
          sortable
          style="min-width: 3rem"
        ></Column>

        <Column
          field="almacenes"
          header="Almacenes"
          sortable
          style="min-width: 4rem"
        >
          <template #body="slotProps">
            <div class="flex flex-col gap-2">
              <div
                v-for="alm in slotProps.data.almacenes"
                :class="`flex items-center justify-between rounded-lg border border-gray-${alm.id==selectedAlmacen?'500':'200'} text-xs bg-${alm.pivot.cantidad_actual==0?'yellow':'gray'}-50 px-3 py-2`"
              >
                <span class="font-medium text-gray-700">
                  {{ alm.nombre }}
                </span>
                <span
                  class="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700"
                >
                  {{ alm.pivot.cantidad_actual>0?alm.pivot.cantidad_actual:'AGOTADO' }}
                </span>
              </div>
            </div>
          </template>
        </Column>
        <!--
                <Column field="estado" header="Estado" sortable style="min-width: 1rem">
                    <template #body="slotProps">
                        {{ slotProps.data.estado }}
                    </template>
                </Column>
            -->

        <Column :exportable="false" style="min-width: 4rem">
          <template #body="slotProps">
            
            <Button
              icon="pi pi-plus"
              rounded
              class="mr-2"
              @click="addCarrito(slotProps.data)"
            />

          </template>
        </Column>
      </DataTable>

      <div class="bg-blue-700 text-white p-2">Lista de productos</div>
    </div>
    <div class="col-span-2">
      <div class="bg-white p-2 rounded-lg shadow-md">
        <div class="bg-blue-700 text-white p-2">Carrito</div>

        <DataTable :value="carrito" tableStyle="min-width: 5rem">
          <Column field="nombre" header="NOMBRE" />
          <Column field="precio_venta_actual" header="PRECIO" />
          <Column field="cantidad" header="CANT" />
          <Column :exportable="false" style="min-width: 2rem">
            <template #body="slotProps">
              <Button
                icon="pi pi-times"
                rounded
                class="mr-2"
                @click="addCarrito(slotProps.data)"
              />
            </template>
          </Column>
        </DataTable>
      </div>

      <div class="bg-white p-2 rounded-lg shadow-md">
        <div class="bg-blue-700 text-white p-2 rounded">Cliente</div>

        <DataTable
          v-if="!clienteProvSeleccionado.id"
          :value="clienteproveedors"
          tableStyle="min-width: 6rem"
        >
          <Column field="tipo" header="Code" />
          <Column field="razon_social" header="Razon social" />
          <Column field="nro_identificacion" header="Nro Identificaión" />
          <Column :exportable="false" style="min-width: 2rem">
            <template #body="slotProps">
              <Button
                icon="pi pi-box"
                rounded
                class="mr-2"
                @click="seleccionarClieProv(slotProps.data)"
              />
            </template>
          </Column>
        </DataTable>
        <div v-else>
          <h3>TIPO: {{ clienteProvSeleccionado.tipo }}</h3>
          <h5>Razon Social: {{ clienteProvSeleccionado.razon_social }}</h5>
        </div>
      </div>

      <div class="bg-white p-4 rounded-lg shadow-md">
        <Button label="Guardar Cambios" @click="generarVenta"></Button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import productoService from "../../../services/producto.service";
import type { ProductoInterface } from "../inventario/Producto.vue";
import sucursalService from "../../../services/sucursal.service";
import almacenService from "../../../services/almacen.service";
import clienteproveedorService from "../../../services/clienteproveedor.service";
import notaService from "../../../services/nota.service.ts";

const productos = ref<ProductoInterface[]>([
  { categoria_id: -1, nombre: "", estado: true, imagen: "" },
]);

const sucursal_id = ref(-1);
const sucursales = ref<any>([]);
const almacenes = ref<any>([]);
const cargando = ref(false);
const buscar = ref<any>(false);
const lazyParams = ref<any>({ page: 0 });
const totalRecords = ref<number>(0);
const selectedAlmacen = ref(0);
const clienteproveedors = ref([]);
/*
const product = ref<ProductoInterface>({
  nombre: "",
  estado: true,
  categoria_id: -1,
  precio_venta_actual: 0,
});
*/
const clienteProvSeleccionado = ref<any>({});

onMounted(() => {
    funListarProductos();
  funGetSucursales();
  funListarClienteProveedors();
});
const carrito = ref<any>([]);
// const productDialog = ref(false);

async function funListarProductos() {
  try {
    cargando.value = true;

    const { data } = await productoService.funListar(
      lazyParams.value.page + 1,
      lazyParams.value.rows,
      buscar.value,
      selectedAlmacen.value,
    );
    productos.value = data.data;
    totalRecords.value = data.total;

    cargando.value = false;
  } catch (error) {
    cargando.value = false;
  }
}

async function funListarClienteProveedors() {
  try {
    const { data } = await clienteproveedorService.funListar();
    clienteproveedors.value = data.data;
  } catch (error) {}
}

const funGetSucursales = async () => {
  const { data } = await sucursalService.funListar();
  sucursales.value = data;
};

const funGetAlmacenes = async () => {
  const { data } = await almacenService.funListar(sucursal_id.value);
  almacenes.value = data;
};

const onPage = (event: any) => {
  lazyParams.value = event;
  console.log(lazyParams.value);
  funListarProductos();
};
const formatCurrency = (value: number) => {
  if (value)
    return value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  return;
};

function seleccionarClieProv(datos: any) {
  clienteProvSeleccionado.value = datos;
}

/*
const editProduct = (prod: any) => {
  product.value = { ...prod };
  productDialog.value = true;
};
*/

const addCarrito = (prod: any) => {
   
  let posicion = carrito.value.findIndex((p: any) => p.id == prod.id);
  if (posicion > -1) {
    carrito.value[posicion].cantidad++;
  } else {
    carrito.value.push({
      id: prod.id,
      almacen_id: selectedAlmacen.value,
      nombre: prod.nombre,
      precio_venta_actual: prod.precio_venta_actual,
      cantidad: 1,
    });
  }
};

async function generarVenta() {

    try {
        let datos = {
          tipo_nota: "venta",
          observaciones: "NINGUNO",
          clienteproveedor_id: clienteProvSeleccionado.value.id,
          movimientos: [],
        };
      
        let productos_carrito: any = [];
        carrito.value.forEach((prod: any) => {
          productos_carrito.push({
            almacen_id: prod.almacen_id,
            producto_id: prod.id,
            cantidad: prod.cantidad,
            tipo_movimiento: "salida",
            precio_compra: 0.0,
            precio_venta: 0.0,
            observaciones: "SIN OBSERVACIONES",
          });
        });
      
        datos.movimientos = productos_carrito;
        console.log("DATOS: ****", datos);
      
        await notaService.guardar(datos);
      
        carrito.value = [];
        clienteProvSeleccionado.value = {};

        funListarProductos();
        
    } catch (error: any) {
        console.log(error.response?.data.error)
        alert(error.response?.data?.message || error.response?.data?.error)
    }
}

/*
function validaBoton(data: any){

    let almacen = data.almacenes.find((alm: any) => alm.id == selectedAlmacen);
    if(!almacen){
        return false;
    }
    return almacen.pivot.cantidad_actual === 0;
}
*/
</script>
