<template>
  <div>
    <SectionHeader title="Dashboard Overview" subtitle="Quick summary of your portfolio and content." />
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div class="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
          <Icon name="heroicons:briefcase" class="w-6 h-6" />
        </div>
        <div>
          <p class="text-sm text-slate-500 font-medium">Portfolio Items</p>
          <p class="text-2xl font-bold text-slate-900">{{ portfolioCount }}</p>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div class="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
          <Icon name="heroicons:document-text" class="w-6 h-6" />
        </div>
        <div>
          <p class="text-sm text-slate-500 font-medium">Insights</p>
          <p class="text-2xl font-bold text-slate-900">0</p>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div class="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
          <Icon name="heroicons:trophy" class="w-6 h-6" />
        </div>
        <div>
          <p class="text-sm text-slate-500 font-medium">Achievements</p>
          <p class="text-2xl font-bold text-slate-900">0</p>
        </div>
      </div>
    </div>

    <div class="mt-12 bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      <h3 class="text-xl font-bold text-slate-900 mb-4">Quick Actions</h3>
      <div class="flex gap-4">
        <PrimaryButton to="/admin/portfolio/create">Add Portfolio Item</PrimaryButton>
        <PrimaryButton to="/admin/insights/create" class="!bg-emerald-600 hover:!bg-emerald-700">Write Insight</PrimaryButton>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: 'admin-auth'
})

const { getAllPortfolio } = usePortfolio()
const portfolioCount = ref(0)

onMounted(async () => {
  try {
    const items = await getAllPortfolio()
    portfolioCount.value = items?.length || 0
  } catch (err) {
    console.error(err)
  }
})
</script>
