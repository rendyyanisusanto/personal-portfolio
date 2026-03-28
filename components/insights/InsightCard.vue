<template>
  <NuxtLink :to="'/insights/' + item.slug" class="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
    <div v-if="item.cover_image" class="relative h-48 overflow-hidden bg-slate-100 shrink-0">
      <img :src="item.cover_image" :alt="item.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" />
    </div>
    <div class="p-6 flex flex-col flex-grow">
      <div class="flex items-center gap-3 mb-4 text-xs font-medium text-slate-500">
        <span v-if="item.category" class="px-2.5 py-1 bg-primary-50 text-primary-700 rounded-md uppercase tracking-wide">
          {{ item.category }}
        </span>
        <span class="flex items-center gap-1">
          <Icon name="heroicons:clock" class="w-4 h-4" />
          {{ item.reading_time || 1 }} min read
        </span>
      </div>
      <h3 class="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">{{ item.title }}</h3>
      <p class="text-slate-600 text-sm line-clamp-3 mb-4 flex-grow">{{ item.excerpt }}</p>
      
      <div class="text-primary-600 text-sm font-semibold flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
        Read Article <Icon name="heroicons:arrow-right" class="w-4 h-4" />
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
defineProps({
  item: Object
})
</script>
