<template>
  <div class="max-w-4xl mx-auto">
    <SectionHeader title="Site Settings" subtitle="Manage global configuration and SEO defaults." />
    
    <div v-if="loading" class="text-slate-500">Loading settings...</div>
    <form v-else @submit.prevent="save" class="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
      
      <div class="space-y-6">
        <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Appearance & Hero</h3>
        
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Hero Title</label>
          <input v-model="form.hero_title" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Hero Description</label>
          <textarea v-model="form.hero_description" rows="3" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"></textarea>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Primary Color (Hex)</label>
            <input v-model="form.primary_color" type="text" placeholder="#0984e3" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
            <p class="text-xs text-slate-400 mt-1">Note: the UI is hardcoded to Tailwind classes, this might require a dynamic css variable setup if you want it to apply globally.</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Contact CTA Text</label>
            <input v-model="form.contact_cta_text" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
          </div>
        </div>
      </div>

      <div class="space-y-6 pt-6">
        <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Default SEO Settings</h3>
        
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Default Title</label>
          <input v-model="form.default_seo_title" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Default Description</label>
          <textarea v-model="form.default_seo_description" rows="3" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"></textarea>
        </div>
        <div>
          <ImageUploader v-model="form.default_og_image" label="Default Open Graph Image" bucket="og-images" />
        </div>
      </div>

      <div class="pt-4 border-t border-slate-100 flex justify-end">
        <PrimaryButton type="submit" :disabled="saving">{{ saving ? 'Saving...' : 'Save Settings' }}</PrimaryButton>
      </div>

      <div v-if="successMsg" class="text-emerald-600 text-sm font-medium mt-2 text-right">{{ successMsg }}</div>
      <div v-if="errorMsg" class="text-red-500 text-sm font-medium mt-2 text-right">{{ errorMsg }}</div>
    </form>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { getSettings, updateSettings } = useSiteSettings()
const loading = ref(true)
const saving = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

const form = ref({
  id: '',
  hero_title: '',
  hero_description: '',
  primary_color: '#0984e3',
  default_seo_title: '',
  default_seo_description: '',
  default_og_image: '',
  contact_cta_text: ''
})

onMounted(async () => {
  try {
    const data = await getSettings()
    if (data) Object.assign(form.value, data)
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})

const save = async () => {
  saving.value = true
  successMsg.value = ''
  errorMsg.value = ''
  try {
    const data = await updateSettings(form.value)
    if (data) Object.assign(form.value, data)
    successMsg.value = 'Settings saved successfully!'
    setTimeout(() => successMsg.value = '', 3000)
  } catch (err) {
    errorMsg.value = err.message
  } finally {
    saving.value = false
  }
}
</script>
