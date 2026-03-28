<template>
  <div class="pt-24 pb-20 max-w-7xl mx-auto px-6">
    <Head>
      <Title>Portfolio</Title>
      <Meta name="description" content="Explore my latest projects and technical applications." />
    </Head>

    <div class="mb-16 max-w-2xl text-center mx-auto">
      <h1 class="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight mb-4">Select Work</h1>
      <p class="text-lg text-slate-600">A showcase of systems, applications, and tools I have built.</p>
    </div>

    <div v-if="pending" class="text-center py-20 text-slate-500">Loading portfolio...</div>
    <div v-else-if="!portfolio?.length" class="text-center py-20 text-slate-500">No portfolio items available yet.</div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <PortfolioCard v-for="(item, index) in portfolio" :key="item.id" :item="item" class="animate-fade-in-up" :style="{ 'animation-delay': `${index * 100}ms` }" />
    </div>
  </div>
</template>

<script setup>
const { getPublishedPortfolio } = usePortfolio()
const { data: portfolio, pending } = await useAsyncData('portfolio_all', () => getPublishedPortfolio())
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
