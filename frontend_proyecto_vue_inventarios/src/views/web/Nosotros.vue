<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 py-16">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Story Section -->
      <div class="text-center mb-16">
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white">Sobre Nuestra Plataforma</h1>
        <p class="mt-4 text-slate-400 text-lg max-w-2xl mx-auto">
          Diseñamos herramientas modernas para eliminar la complejidad en la administración de negocios.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-white">Nuestra Misión</h2>
          <p class="text-slate-400 leading-relaxed">
            Ofrecer a pequeñas y medianas empresas un software ágil, rápido y seguro que centralice sus compras, ventas e inventario sin requerir largas semanas de capacitación.
          </p>
          <p class="text-slate-400 leading-relaxed">
            Creemos que el acceso a datos precisos en tiempo real permite tomar decisiones operativas más eficientes y rentables.
          </p>
        </div>
        <div class="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50 space-y-4">
          <h3 class="text-xl font-semibold text-indigo-400">Stack Tecnológico</h3>
          <p class="text-sm text-slate-300">
            Desarrollado con arquitectura moderna garantizando alta disponibilidad, seguridad y una interfaz reactiva.
          </p>
          <div class="flex flex-wrap gap-2 pt-2">
            <span class="px-3 py-1 bg-slate-900 text-xs font-mono text-emerald-400 rounded-md border border-slate-700">Vue 3</span>
            <span class="px-3 py-1 bg-slate-900 text-xs font-mono text-sky-400 rounded-md border border-slate-700">Tailwind CSS</span>
            <span class="px-3 py-1 bg-slate-900 text-xs font-mono text-indigo-400 rounded-md border border-slate-700">REST API / Node.js</span>
            <span class="px-3 py-1 bg-slate-900 text-xs font-mono text-amber-400 rounded-md border border-slate-700">Database SQL</span>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-slate-800 text-center">
        <div>
          <p class="text-3xl sm:text-4xl font-extrabold text-indigo-400">99.9%</p>
          <p class="text-xs text-slate-400 mt-1 uppercase tracking-wider">Disponibilidad</p>
        </div>
        <div>
          <p class="text-3xl sm:text-4xl font-extrabold text-emerald-400">+10k</p>
          <p class="text-xs text-slate-400 mt-1 uppercase tracking-wider">Transacciones/día</p>
        </div>
        <div>
          <p class="text-3xl sm:text-4xl font-extrabold text-sky-400">&lt; 100ms</p>
          <p class="text-xs text-slate-400 mt-1 uppercase tracking-wider">Respuesta API</p>
        </div>
        <div>
          <p class="text-3xl sm:text-4xl font-extrabold text-amber-400">24/7</p>
          <p class="text-xs text-slate-400 mt-1 uppercase tracking-wider">Soporte Técnico</p>
        </div>
      </div>
    </div>
  </div>
</template>