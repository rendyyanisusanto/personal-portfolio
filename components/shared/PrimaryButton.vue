<template>
  <a v-if="to && isExternal" :href="to" target="_blank" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm cursor-pointer">
    <slot />
  </a>
  <NuxtLink v-else-if="to && !isExternal" :to="to" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm cursor-pointer">
    <slot />
  </NuxtLink>
  <button v-else :type="type" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
    <slot />
  </button>
</template>

<script setup>
const props = defineProps({
  to: String,
  type: {
    type: String,
    default: 'button'
  }
})

const isExternal = computed(() => props.to?.startsWith('http') || props.to?.startsWith('mailto'))
</script>
