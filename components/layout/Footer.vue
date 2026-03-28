<template>
  <footer class="bg-white border-t border-slate-100 py-12">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div class="text-center md:text-left">
        <h3 class="text-lg font-display font-bold text-slate-900">Rendy<span class="text-primary-600">.</span></h3>
        <p class="text-sm text-slate-500 mt-1">Fullstack Developer & System Builder</p>
      </div>
      
      <div class="flex gap-6">
        <a href="#" target="_blank" class="text-slate-400 hover:text-primary-600 transition-colors">
          <Icon name="heroicons:globe-alt" class="w-5 h-5" />
        </a>
        <a href="#" target="_blank" class="text-slate-400 hover:text-primary-600 transition-colors">
          <Icon name="heroicons:envelope" class="w-5 h-5" />
        </a>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-slate-50 text-center">
      <p class="text-xs text-slate-400">&copy; {{ new Date().getFullYear() }} Rendy. All rights reserved.</p>
    </div>
  </footer>
</template>
