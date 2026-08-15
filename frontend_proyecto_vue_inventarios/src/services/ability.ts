import { Ability } from "@casl/ability";

const permisos = localStorage.getItem('permisos') || "[]";
export default new Ability(JSON.parse(permisos) || [{action: 'show'}] );