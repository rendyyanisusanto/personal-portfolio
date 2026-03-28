<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <SectionHeader title="Portfolio Items" class="!mb-0" />
      <PrimaryButton to="/admin/portfolio/create">Add New Project</PrimaryButton>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-slate-50 border-b border-slate-100 text-sm font-medium text-slate-500">
            <th class="py-4 px-6">Project Title</th>
            <th class="py-4 px-6 text-center">Status</th>
            <th class="py-4 px-6 text-center">Featured</th>
            <th class="py-4 px-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading" class="border-b border-slate-100">
            <td colspan="4" class="py-12 text-center text-slate-500">Loading portfolio items...</td>
          </tr>
          <tr v-else-if="items.length === 0" class="border-b border-slate-100">
            <td colspan="4" class="py-12 text-center text-slate-500">No portfolio items found. Create your first one.</td>
          </tr>
          <tr v-for="item in items" :key="item.id" class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
            <td class="py-4 px-6">
              <div class="font-medium text-slate-900">{{ item.title }}</div>
              <div class="text-sm text-slate-500 truncate max-w-xs">{{ item.slug }}</div>
            </td>
            <td class="py-4 px-6 text-center">
              <span :class="item.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'" class="px-2 py-1 rounded-md text-xs font-medium">
                {{ item.status }}
              </span>
            </td>
            <td class="py-4 px-6 text-center">
              <Icon v-if="item.featured" name="heroicons:star-solid" class="w-5 h-5 text-amber-400 mx-auto" />
              <Icon v-else name="heroicons:star" class="w-5 h-5 text-slate-300 mx-auto" />
            </td>
            <td class="py-4 px-6 text-right">
              <div class="flex items-center justify-end gap-3">
                <NuxtLink :to="'/admin/portfolio/' + item.id + '/edit'" class="text-slate-400 hover:text-primary-600 transition-colors">
                  <Icon name="heroicons:pencil-square" class="w-5 h-5" />
                </NuxtLink>
                <button @click="handleDelete(item.id)" class="text-slate-400 hover:text-red-600 transition-colors">
                  <Icon name="heroicons:trash" class="w-5 h-5" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { getAllPortfolio, deletePortfolio } = usePortfolio()
const items = ref([])
const loading = ref(true)

const loadItems = async () => {
  loading.value = true
  try {
    items.value = await getAllPortfolio() || []
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(loadItems)

const handleDelete = async (id) => {
  if (confirm('Are you sure you want to delete this portfolio item?')) {
    try {
      await deletePortfolio(id)
      await loadItems()
    } catch (err) {
      alert(err.message)
    }
  }
}
</script>
