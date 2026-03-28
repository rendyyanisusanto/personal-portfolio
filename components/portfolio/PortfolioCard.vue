<template>
  <NuxtLink :to="'/portfolio/' + item.slug" class="group block bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div class="relative h-60 overflow-hidden bg-slate-100">
      <img :src="item.cover_image || '/photo2.png'" :alt="item.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" />
      <div v-if="item.category" class="absolute top-4 left-4">
        <span class="px-3 py-1 bg-white/90 backdrop-blur-sm shadow-sm text-xs font-bold text-primary-700 rounded-full uppercase tracking-wider">
          {{ item.category }}
        </span>
      </div>
    </div>
    <div class="p-6">
      <h3 class="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{{ item.title }}</h3>
      <p class="text-slate-600 text-sm line-clamp-2 mb-4">{{ item.summary }}</p>
      
      <div class="flex flex-wrap gap-2">
        <span v-for="tech in item.tech_stack?.slice(0, 3)" :key="tech" class="px-2.5 py-1 bg-slate-50 border border-slate-100 text-slate-600 text-xs font-medium rounded-md">
          {{ tech }}
        </span>
        <span v-if="item.tech_stack?.length > 3" class="px-2.5 py-1 bg-slate-50 border border-slate-100 text-slate-500 text-xs font-medium rounded-md">
          +{{ item.tech_stack.length - 3 }}
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
defineProps({
  item: Object
})
</script>
