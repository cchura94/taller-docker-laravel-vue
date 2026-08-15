<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 font-sans">
    <!-- Hero Section -->
    <section class="relative overflow-hidden py-20 lg:py-32 border-b border-slate-800">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900 pointer-events-none"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span class="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wide text-blue-400 bg-blue-950/60 border border-blue-800/50 rounded-full mb-6">
          <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span> Sistema ERP Integral
        </span>
        
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Control total de tus <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Inventarios, Ventas y Compras</span>
        </h1>
        
        <p class="max-w-2xl mx-auto text-lg text-slate-400 mb-10">
          La plataforma en la nube diseñada para optimizar tus procesos operativos, automatizar reportes financieros y escalar tu negocio con decisiones basadas en datos.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <router-link to="/servicios" class="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl shadow-lg shadow-blue-600/30 transition-all duration-200">
            Explorar Módulos
          </router-link>
          <a href="#demo" class="w-full sm:w-auto px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium rounded-xl transition-all duration-200">
            Acceder al Panel Admin
          </a>
        </div>
      </div>
    </section>

    <!-- Highlights Section -->
    <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-3 gap-8">
        <div class="p-6 bg-slate-800/50 border border-slate-700/60 rounded-2xl backdrop-blur-sm">
          <div class="w-12 h-12 bg-blue-600/10 text-blue-400 rounded-xl flex items-center justify-center mb-4 text-2xl">
            📦
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Gestión de Stock</h3>
          <p class="text-slate-400 text-sm">Control multi-bodega, alertas de desabastecimiento y trazabilidad en tiempo real de cada producto.</p>
        </div>

        <div class="p-6 bg-slate-800/50 border border-slate-700/60 rounded-2xl backdrop-blur-sm">
          <div class="w-12 h-12 bg-cyan-600/10 text-cyan-400 rounded-xl flex items-center justify-center mb-4 text-2xl">
            💰
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Ventas & Facturación</h3>
          <p class="text-slate-400 text-sm">Punto de venta (POS) ágil, generación de facturas electrónicas y gestión fluida de clientes.</p>
        </div>

        <div class="p-6 bg-slate-800/50 border border-slate-700/60 rounded-2xl backdrop-blur-sm">
          <div class="w-12 h-12 bg-indigo-600/10 text-indigo-400 rounded-xl flex items-center justify-center mb-4 text-2xl">
            🚚
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Órdenes de Compra</h3>
          <p class="text-slate-400 text-sm">Administra proveedores, registra entradas de mercancía y calcula costos promedios automáticamente.</p>
        </div>
      </div>
    </section>
  </div>
</template>