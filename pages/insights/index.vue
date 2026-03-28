<template>
  <div class="pt-24 pb-20 max-w-7xl mx-auto px-6">
    <Head>
      <Title>Insights</Title>
      <Meta name="description" content="Thoughts, tutorials, and insights on software engineering and system design." />
    </Head>

    <div class="mb-16 max-w-2xl text-center mx-auto">
      <h1 class="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-4">Insights & Writing</h1>
      <p class="text-lg text-slate-600">Thoughts, tutorials, and deep dives into system architecture and web development.</p>
    </div>

    <div v-if="pending" class="text-center py-20 text-slate-500">Loading insights...</div>
    <div v-else-if="!insights?.length" class="text-center py-20 text-slate-500">No articles published yet.</div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <InsightCard v-for="(item, index) in insights" :key="item.id" :item="item" class="animate-fade-in-up" :style="{ 'animation-delay': `${index * 100}ms` }" />
    </div>
  </div>
</template>

<script setup>
const { getPublishedInsights } = useInsights()
const { data: insights, pending } = await useAsyncData('insights_all', () => getPublishedInsights())
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  transform: translateY(20px);
}
@keyframes fadeInUp {
  to { opacity: 1; transform: translateY(0); }
}
</style>
