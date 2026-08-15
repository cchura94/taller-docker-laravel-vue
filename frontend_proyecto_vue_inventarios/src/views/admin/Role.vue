<template>

    <div class="card">

        <div class="flex justify-between mb-4">

            <h2 class="text-xl font-bold">
                Roles
            </h2>

            <Button
                label="Nuevo Rol"
                icon="pi pi-plus"
                @click="nuevoRol"
            />

        </div>


        <DataTable
            :value="roles"
            tableStyle="min-width: 50rem"
        >

            <Column
                field="id"
                header="ID"
            />

            <Column
                field="nombre"
                header="NOMBRE"
            />

            <Column header="PERMISOS">

                <template #body="slotProps">

                    <div class="flex flex-wrap gap-1">

                        <span
                            v-for="permission in slotProps.data.permisos"
                            :key="permission.id"
                            class="text-sm"
                        >
                            {{ permission.nombre }}
                        </span>

                    </div>

                </template>

            </Column>


            <Column
                header="ACCIONES"
                :exportable="false"
                style="min-width: 12rem"
            >

                <template #body="slotProps">

                    <!-- PERMISOS -->
                    <Button
                        icon="pi pi-lock"
                        rounded
                        severity="info"
                        class="mr-2"
                        v-tooltip.top="'Asignar permisos'"
                        @click="editarPermisos(slotProps.data)"
                    />

                    <!-- EDITAR -->
                    <Button
                        icon="pi pi-pencil"
                        rounded
                        class="mr-2"
                        @click="editRol(slotProps.data)"
                    />

                    <!-- ELIMINAR -->
                    <Button
                        icon="pi pi-trash"
                        variant="outlined"
                        rounded
                        severity="danger"
                        @click="eliminarRol(slotProps.data)"
                    />

                </template>

            </Column>

        </DataTable>

        <Dialog
    v-model:visible="visibleDialog"
    modal
    :header="rol.id ? 'Editar Rol' : 'Nuevo Rol'"
    :style="{ width: '30rem' }"
>

    <div class="flex flex-col gap-2">

        <label
            for="name"
            class="font-semibold"
        >
            Nombre del Rol
        </label>

        <InputText
            id="name"
            v-model="rol.nombre"
            placeholder="Ej: ADMIN"
            class="w-full"
        />

    </div>


    <template #footer>

        <Button
            label="Cancelar"
            severity="secondary"
            @click="visibleDialog = false"
        />

        <Button
            label="Guardar"
            icon="pi pi-save"
            @click="guardarRol"
        />

    </template>

</Dialog>

<Dialog
    v-model:visible="visiblePermisosDialog"
    modal
    header="Asignar Permisos"
    :style="{ width: '40rem' }"
>

    <div v-if="rolPermisos">

        <div class="mb-4">

            <span class="font-semibold">
                Rol:
            </span>

            <span class="ml-2">
                {{ rolPermisos.nombre }}
            </span>

        </div>


        <div class="flex flex-col gap-2">

            <label
                for="permisos"
                class="font-semibold"
            >
                Permisos
            </label>


            <MultiSelect
                id="permisos"
                v-model="permisosSeleccionados"
                :options="permisos"
                optionLabel="nombre"
                placeholder="Seleccione los permisos"
                display="chip"
                :filter="true"
                class="w-full"
            />

        </div>

    </div>


    <template #footer>

        <Button
            label="Cancelar"
            severity="secondary"
            @click="visiblePermisosDialog = false"
        />

        <Button
            label="Guardar Permisos"
            icon="pi pi-save"
            @click="guardarPermisos"
        />

    </template>

</Dialog>
    </div>

</template>

<script setup lang="ts">

import { onMounted, ref } from 'vue';

import roleService from '../../services/role.service';

import MultiSelect from 'primevue/multiselect';
import permisoService from '../../services/permiso.service';

const roles = ref<any[]>([]);

const permisos = ref<any[]>([]);

const rol = ref<any>({
    nombre: ''
});

const visibleDialog = ref(false);

const visiblePermisosDialog = ref(false);

const rolPermisos = ref<any>(null);

const permisosSeleccionados = ref<any[]>([]);


// ========================================
// LISTAR ROLES
// ========================================

onMounted(() => {
    funListarRoles();
});


async function funListarRoles() {

    const { data } = await roleService.funListar();

    roles.value = data;
}


// ========================================
// CREAR / EDITAR
// ========================================

function nuevoRol() {

    rol.value = {
        nombre: ''
    };

    visibleDialog.value = true;
}


function editRol(data: any) {

    rol.value = {
        ...data
    };

    visibleDialog.value = true;
}


async function guardarRol() {

    if (rol.value.id) {

        await roleService.funModificar(
            rol.value.id,
            rol.value
        );

    } else {

        await roleService.funGuardar(
            rol.value
        );
    }

    visibleDialog.value = false;

    rol.value = {
        name: ''
    };

    await funListarRoles();
}


// ========================================
// ELIMINAR
// ========================================

async function eliminarRol(data: any) {

    if (!confirm(`¿Eliminar el rol ${data.name}?`)) {
        return;
    }

    await roleService.funEliminar(data.id);

    await funListarRoles();
}


// ========================================
// PERMISOS
// ========================================

async function editarPermisos(data: any) {

    rolPermisos.value = data;

    // Obtener todos los permisos
    const response = await permisoService.funListar();

    permisos.value = response.data.data;

    // Permisos actuales del rol
    permisosSeleccionados.value = data.permissions
        ? [...data.permissions]
        : [];

    visiblePermisosDialog.value = true;
}


// ========================================
// GUARDAR PERMISOS
// ========================================

async function guardarPermisos() {

    const permissionIds = permisosSeleccionados.value.map(
        (permission: any) => permission.id
    );

    await roleService.funAddPermisosRole(
        rolPermisos.value.id,
        {permisos: permissionIds}
    );

    visiblePermisosDialog.value = false;

    await funListarRoles();
}

</script>