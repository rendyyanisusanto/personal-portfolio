<template>
  <div v-if="pending" class="pt-32 pb-20 text-center text-slate-500 min-h-screen">Loading article...</div>
  <div v-else-if="!item" class="pt-32 pb-20 text-center text-slate-500 min-h-screen">Article not found</div>
  <article v-else class="pt-24 pb-20 max-w-3xl mx-auto px-6">
    <Head>
      <Title>{{ item.seo_title || item.title }}</Title>
      <Meta name="description" :content="item.seo_description || item.excerpt" />
      <Meta v-if="item.meta_robots" name="robots" :content="item.meta_robots" />
      <Meta v-if="item.seo_keywords" name="keywords" :content="item.seo_keywords" />
      <Link v-if="item.canonical_url" rel="canonical" :href="item.canonical_url" />
    </Head>

    <NuxtLink to="/insights" class="inline-flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors mb-8">
      <Icon name="heroicons:arrow-left" class="w-4 h-4" />
      Back to Insights
    </NuxtLink>

    <header class="mb-12 text-center">
      <div class="flex items-center justify-center gap-3 mb-6 text-sm font-medium text-slate-500">
        <span v-if="item.category" class="px-3 py-1 bg-primary-50 text-primary-700 rounded-md uppercase tracking-wider font-bold">
          {{ item.category }}
        </span>
        <span class="flex items-center gap-1">
          <Icon name="heroicons:calendar" class="w-4 h-4" />
          {{ new Date(item.published_at).toLocaleDateString() }}
        </span>
        <span class="flex items-center gap-1">
          <Icon name="heroicons:clock" class="w-4 h-4" />
          {{ item.reading_time || 1 }} min read
        </span>
      </div>
      
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-tight mb-6">
        {{ item.title }}
      </h1>
      <p class="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
        {{ item.excerpt }}
      </p>
    </header>

    <div v-if="item.cover_image" class="relative rounded-3xl overflow-hidden mb-16 shadow-xl border border-slate-100 bg-slate-100 aspect-video">
      <img :src="item.cover_image" :alt="item.title" class="w-full h-full object-cover" />
    </div>

    <div class="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-primary-600 hover:prose-a:text-primary-700">
      <div style="white-space: pre-wrap;">{{ item.content }}</div>
    </div>
  </article>
</template>

<script setup>
const route = useRoute()
const { getInsightBySlug } = useInsights()
const { data: item, pending } = await useAsyncData('insight_' + route.params.slug, () => getInsightBySlug(route.params.slug))
</script>
