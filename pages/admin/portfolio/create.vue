<template>
  <div class="max-w-4xl mx-auto pb-12">
    <div class="flex items-center gap-4 mb-8">
      <NuxtLink to="/admin/portfolio" class="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
        <Icon name="heroicons:arrow-left" class="w-6 h-6" />
      </NuxtLink>
      <SectionHeader title="Create Portfolio Item" class="!mb-0" />
    </div>

    <PortfolioForm :saving="saving" @save="handleSave" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { savePortfolio } = usePortfolio()
const router = useRouter()
const saving = ref(false)

const handleSave = async (data) => {
  saving.value = true
  try {
    await savePortfolio(data)
    router.push('/admin/portfolio')
  } catch (err) {
    alert(err.message)
    saving.value = false
  }
}
</script>
