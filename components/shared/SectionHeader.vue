<template>
  <div class="mb-12">
    <h2 class="text-3xl font-display font-bold text-slate-900 tracking-tight">{{ title }}</h2>
    <p v-if="subtitle" class="text-slate-500 mt-2 text-lg">{{ subtitle }}</p>
    <div class="h-1 w-12 bg-primary-600 mt-6 rounded-full"></div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String
})
</script>
