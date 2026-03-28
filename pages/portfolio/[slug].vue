<template>
  <div v-if="pending" class="pt-32 pb-20 text-center text-slate-500 min-h-screen">Loading project details...</div>
  <div v-else-if="!item" class="pt-32 pb-20 text-center text-slate-500 min-h-screen">Project not found</div>
  <article v-else class="pt-24 pb-20 max-w-4xl mx-auto px-6">
    <Head>
      <Title>{{ item.seo_title || item.title }}</Title>
      <Meta name="description" :content="item.seo_description || item.summary" />
      <Meta v-if="item.meta_robots" name="robots" :content="item.meta_robots" />
      <Meta v-if="item.seo_keywords" name="keywords" :content="item.seo_keywords" />
      <Link v-if="item.canonical_url" rel="canonical" :href="item.canonical_url" />
    </Head>

    <NuxtLink to="/portfolio" class="inline-flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors mb-8">
      <Icon name="heroicons:arrow-left" class="w-4 h-4" />
      Back to Portfolio
    </NuxtLink>

    <header class="mb-12">
      <div v-if="item.category" class="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-wider rounded-full inline-block mb-4 border border-primary-100">
        {{ item.category }}
      </div>
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-tight mb-6">
        {{ item.title }}
      </h1>
      <p class="text-xl text-slate-600 leading-relaxed mb-8">
        {{ item.summary }}
      </p>
      
      <div v-if="item.tech_stack?.length" class="flex flex-wrap gap-2">
        <span v-for="tech in item.tech_stack" :key="tech" class="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg">
          {{ tech }}
        </span>
      </div>
    </header>

    <div class="relative rounded-3xl overflow-hidden mb-16 shadow-2xl border border-slate-100 bg-slate-100 aspect-video">
      <img :src="item.cover_image || '/photo3.png'" :alt="item.title" class="w-full h-full object-cover" />
    </div>

    <div class="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-primary-600 hover:prose-a:text-primary-700">
      <div style="white-space: pre-wrap;">{{ item.content }}</div>
    </div>
  </article>
</template>

<script setup>
const route = useRoute()
const { getPortfolioBySlug } = usePortfolio()
const { data: item, pending } = await useAsyncData('portfolio_' + route.params.slug, () => getPortfolioBySlug(route.params.slug))
</script>
