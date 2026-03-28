<template>
  <header class="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
      <NuxtLink to="/" class="text-xl font-display font-bold text-slate-900 tracking-tight">
        Rendy<span class="text-primary-600">.</span>
      </NuxtLink>
      
      <nav class="hidden md:flex gap-8 items-center">
        <NuxtLink to="/" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Home</NuxtLink>
        <NuxtLink to="/portfolio" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Portfolio</NuxtLink>
        <NuxtLink to="/insights" class="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Insights</NuxtLink>
      </nav>

      <div class="flex items-center gap-4">
        <NuxtLink to="/#contact" class="hidden md:inline-flex px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-primary-600 transition-colors shadow-sm">
          Get in Touch
        </NuxtLink>
        <button class="md:hidden p-2 text-slate-600">
          <Icon name="heroicons:bars-3" class="w-6 h-6" />
        </button>
      </div>
    </div>
  </header>
</template>
