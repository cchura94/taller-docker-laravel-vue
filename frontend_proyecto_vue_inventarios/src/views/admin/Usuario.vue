<template>
    <div class="card">
        <div v-if="ability.can('CREAR', 'USUARIO')">
            <Button label="Nuevo Usuario" @click="visibleDialog = true" />
        </div>

        <Dialog v-model:visible="visibleDialog" modal header="Edit Profile" :style="{ width: '25rem' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Ingrese datos.</span>
            <div class="flex items-center gap-4 mb-4">
                <label for="username" class="font-semibold w-24">Nombre Usuario</label>
                <InputText id="username" class="flex-auto" autocomplete="off" v-model="usuario.name" />
            </div>
            <div class="flex items-center gap-4 mb-8">
                <label for="email" class="font-semibold w-24">Correo Electronico</label>
                <InputText id="email" class="flex-auto" autocomplete="off" v-model="usuario.email" />
            </div>
            <div class="flex items-center gap-4 mb-8">
                <label for="pass" class="font-semibold w-24">Contraseña</label>
                <InputText type="password" id="pass" class="flex-auto" autocomplete="off"  v-model="usuario.password" />
            </div>
            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDialog = false"></Button>
                <Button type="button" label="Guardar Usuario" @click="funGuardarUsuario()"></Button>
            </div>
        </Dialog>

        <div v-if="ability.can('LISTAR', 'USUARIO')">
            <DataTable :value="usuarios" tableStyle="min-width: 50rem" selectionMode="single">
               <Column field="id" header="ID" />
               <Column field="name" header="NOMBRE" />
               <Column field="email" header="CORREO" />
               <Column  header="ROLES">
                   <template #body="slotProps">
                       <ul>
                           <li v-for="rol in slotProps.data.roles">{{ rol.nombre }}</li>
                       </ul>
                   </template>
               </Column>
               
               <Column field="created_at" header="FECHA CREACIÓN" />
               <Column header="ACCIONES" :exportable="false" style="min-width: 2rem">
                   <template #body="slotProps">
                    <Button
                        v-if="ability.can('MODIFICAR', 'USUARIO')"
                        icon="pi pi-users"
                        rounded
                        severity="info"
                        class="mr-2"
                        v-tooltip.top="'Administrar roles'"
                        @click="editRolesUsuario(slotProps.data)"
                    />


                       <Button icon="pi pi-pencil" rounded class="mr-2" @click="editUsuario(slotProps.data)" v-if="ability.can('MODIFICAR', 'USUARIO')" />
                       <Button icon="pi pi-trash" variant="outlined" rounded severity="danger" @click="confirmDeleteUsuario(slotProps.data)" />
                   </template>
               </Column>
           </DataTable>
        </div>
    </div>

    <Dialog
    v-model:visible="visibleRolesDialog"
    modal
    header="Administrar Roles"
    :style="{ width: '30rem' }"
>
    <div v-if="usuarioRoles">

        <div class="mb-4">
            <span class="font-semibold">
                Usuario:
            </span>

            <span class="ml-2">
                {{ usuarioRoles.name }}
            </span>
        </div>

        <div class="flex flex-col gap-2">
            <label for="roles" class="font-semibold">
                Seleccione los roles
            </label>
            <MultiSelect
                id="roles"
                v-model="rolesSeleccionados"
                :options="roles"
                optionLabel="nombre"
                placeholder="Seleccione los roles"
                display="chip"
                class="w-full"
            />
        </div>

    </div>

    <template #footer>
        <Button
            label="Cancelar"
            severity="secondary"
            @click="visibleRolesDialog = false"
        />

        <Button
            label="Guardar Roles"
            icon="pi pi-save"
            @click="guardarRolesUsuario"
        />
    </template>
</Dialog>

    <h1>Lista de Usuarios</h1>
    {{usuario}}
    <form>
        <label for="">Ingrese Nombre</label>
        <input type="text" v-model="usuario.name">
        <br>
        <label for="">Ingrese Correo</label>
        <input type="email" v-model="usuario.email">
        <br>
        <label for="">Ingrese Contraseña</label>
        <input type="password" v-model="usuario.password">
        <br>
        <button type="button" @click="funGuardarUsuario()">Guardar Cambios</button>
    </form>
    <table border="1">
        <thead>
            <tr>
                <th>ID</th>
                <th>NOMBRE</th>
                <th>CORREO</th>
                <th>ACCION</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="us in usuarios">
                <td>{{ us.id }}</td>
                <td>{{ us.name }}</td>
                <td>{{ us.email }}</td>
                <td></td>
            </tr>
        </tbody>

    </table>


</template>

<script setup lang="ts">
    import { onMounted, ref } from 'vue';
    import usuarioService from '../../services/usuario.service';
import ability from '../../services/ability';
import roleService from '../../services/role.service';

    const usuarios = ref<any>([]);
    const usuario = ref<any>({name: "", email: "", password: ""});
    const visibleDialog = ref(false);

    const visibleRolesDialog = ref(false);

    const usuarioRoles = ref<any>(null);

    const roles = ref<any[]>([]);

    const rolesSeleccionados = ref<any[]>([]);

    onMounted(() => {
        funListarUsuarios();
        funListarRoles();
    })

    async function funListarUsuarios(){
        const { data } = await usuarioService.funListar()
        usuarios.value = data.data;
    }

    async function funGuardarUsuario(){
        if(usuario.value.id){
            // editar
            await usuarioService.funModificar(usuario.value.id, usuario.value);
        }else{
            await usuarioService.funGuardar(usuario.value);
        }
        funListarUsuarios();
        visibleDialog.value = false;
        usuario.value = {};
    }

    function editUsuario(user: any){
        const {...datos} = user;
        usuario.value = datos;
        visibleDialog.value = true;
    }

    async function confirmDeleteUsuario(user: any){
        if(confirm("Está seguro de eliminar el usuario?")){
            await usuarioService.funEliminar(user.id);
            funListarUsuarios();
        }
    }

    function editRolesUsuario(user: any) {
        // console.log(user);
        usuarioRoles.value = user;

        // Tomamos solamente los roles que ya tiene el usuario
        rolesSeleccionados.value = user.roles ? [...user.roles] : [];
        // console.log(rolesSeleccionados.value);

        visibleRolesDialog.value = true;

        
    }

    async function funListarRoles() {
        const { data } = await roleService.funListar();
        roles.value = data;
    }

    async function guardarRolesUsuario() {

        if (!usuarioRoles.value) {
            return;
        }

        const rolesIds = rolesSeleccionados.value.map(
            (rol: any) => rol.id
        );

        await usuarioService.asignar_role(
            usuarioRoles.value.id,
            rolesIds
        );

        visibleRolesDialog.value = false;

        await funListarUsuarios();
    }
</script>