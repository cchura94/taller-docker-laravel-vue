<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white">Módulos del Sistema</h1>
        <p class="mt-4 text-slate-400 text-lg">
          Descubre todas las herramientas diseñadas para simplificar la gestión operativa de tu empresa.
        </p>
      </div>

      <!-- Feature Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div 
          v-for="service in services" 
          :key="service.id"
          class="p-8 rounded-2xl bg-slate-800/50 border border-slate-700/60 hover:border-indigo-500/50 transition"
        >
          <div class="flex items-center gap-4 mb-4">
            <div class="w-10 h-10 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
              {{ service.icon }}
            </div>
            <h2 class="text-2xl font-bold text-white">{{ service.title }}</h2>
          </div>
          <p class="text-slate-400 mb-6 leading-relaxed">{{ service.description }}</p>
          <ul class="space-y-2">
            <li v-for="(feature, idx) in service.features" :key="idx" class="flex items-center text-sm text-slate-300 gap-2">
              <span class="text-emerald-400">✓</span> {{ feature }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Banner de Acceso Admin -->
      <div class="rounded-2xl bg-gradient-to-r from-indigo-900/60 to-slate-800 border border-indigo-700/40 p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 class="text-2xl font-bold text-white">¿Listo para probar el panel administrativo?</h3>
          <p class="text-slate-300 mt-2">Accede al demo funcional y experimenta el control total en vivo.</p>
        </div>
        <router-link to="/admin" class="whitespace-nowrap px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition">
          Ingresar al Panel
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const services = ref([
  {
    id: 1,
    icon: '📦',
    title: 'Módulo de Inventarios',
    description: 'Asegura la trazabilidad completa de cada producto en tus almacenes.',
    features: ['Kardex en tiempo real', 'Multialmacén y transferencias', 'Alertas automáticas de stock mínimo', 'Escaneo de código de barras']
  },
  {
    id: 2,
    icon: '💳',
    title: 'Módulo de Ventas / POS',
    description: 'Procesamiento de ventas rápido, flexible e integrado con caja.',
    features: ['Punto de Venta rápido (POS)', 'Reportes por vendedor y caja', 'Facturación e impresión de tickets', 'Gestión de clientes y crédito']
  },
  {
    id: 3,
    icon: '🛒',
    title: 'Módulo de Compras',
    description: 'Optimiza la relación con proveedores y mantiene bajos los costos de adquisición.',
    features: ['Órdenes de compra automatizadas', 'Recepciones parciales o totales', 'Cuentas por pagar a proveedores', 'Historial de precios de compra']
  },
  {
    id: 4,
    icon: '📊',
    title: 'Panel Administrador',
    description: 'Visualiza la salud financiera de tu negocio desde un único lugar.',
    features: ['Métricas e indicadores en tiempo real', 'Gestión de roles y permisos', 'Exportación de reportes (Excel/PDF)', 'Auditoría de usuarios']
  }
])
</script>