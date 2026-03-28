<template>
  <header class="flex items-center justify-between w-full">
    <button class="md:hidden p-2 text-slate-500 hover:text-slate-700">
      <Icon name="heroicons:bars-3" class="w-6 h-6" />
    </button>
    
    <div class="text-lg font-medium text-slate-800 hidden md:block">
      {{ routeName }}
    </div>

    <div class="flex items-center gap-4">
      <NuxtLink to="/" target="_blank" class="flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 transition-colors">
        <Icon name="heroicons:arrow-top-right-on-square" class="w-4 h-4" />
        <span>View Site</span>
      </NuxtLink>
      <div class="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border border-primary-200">
        A
      </div>
    </div>
  </header>
</template>

<script setup>
const route = useRoute()
const routeName = computed(() => {
  const path = route.path.split('/').pop() || 'Dashboard'
  if (path === 'admin') return 'Dashboard'
  return path.charAt(0).toUpperCase() + path.slice(1)
})
</script>
