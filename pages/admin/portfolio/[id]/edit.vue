<template>
  <div class="max-w-4xl mx-auto pb-12">
    <div class="flex items-center gap-4 mb-8">
      <NuxtLink to="/admin/portfolio" class="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
        <Icon name="heroicons:arrow-left" class="w-6 h-6" />
      </NuxtLink>
      <SectionHeader title="Edit Portfolio Item" class="!mb-0" />
    </div>

    <div v-if="loading" class="text-slate-500">Loading...</div>
    <PortfolioForm v-else :initialData="item" :saving="saving" @save="handleSave" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const router = useRouter()
const { getPortfolioById, savePortfolio } = usePortfolio()

const item = ref({})
const loading = ref(true)
const saving = ref(false)

onMounted(async () => {
  try {
    const data = await getPortfolioById(route.params.id)
    if (data) item.value = data
  } catch (err) {
    console.error(err)
    router.push('/admin/portfolio')
  } finally {
    loading.value = false
  }
})

const handleSave = async (data) => {
  saving.value = true
  try {
    await savePortfolio({ ...data, id: route.params.id })
    router.push('/admin/portfolio')
  } catch (err) {
    alert(err.message)
    saving.value = false
  }
}
</script>
