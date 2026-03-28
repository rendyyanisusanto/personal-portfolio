<template>
  <div class="max-w-4xl mx-auto">
    <SectionHeader title="Manage Profile" subtitle="Update your personal information and bio." />
    
    <div v-if="loading" class="text-slate-500">Loading profile...</div>
    <form v-else @submit.prevent="save" class="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input v-model="form.full_name" type="text" required class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input v-model="form.title" type="text" required class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">Short Bio</label>
        <textarea v-model="form.short_bio" rows="2" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"></textarea>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">About Me (Markdown/Text)</label>
        <textarea v-model="form.about_me" rows="6" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"></textarea>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input v-model="form.email" type="email" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">WhatsApp</label>
          <input v-model="form.whatsapp" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">GitHub URL</label>
          <input v-model="form.github" type="url" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">LinkedIn URL</label>
          <input v-model="form.linkedin" type="url" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
      </div>

      <div>
        <ImageUploader v-model="form.photo_url" label="Profile Photo" bucket="profile" />
      </div>

      <div class="pt-4 border-t border-slate-100 flex justify-end">
        <PrimaryButton type="submit" :disabled="saving">{{ saving ? 'Saving...' : 'Save Profile' }}</PrimaryButton>
      </div>

      <div v-if="successMsg" class="text-emerald-600 text-sm font-medium mt-2 text-right">{{ successMsg }}</div>
      <div v-if="errorMsg" class="text-red-500 text-sm font-medium mt-2 text-right">{{ errorMsg }}</div>
    </form>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { getProfile, updateProfile } = useProfile()
const loading = ref(true)
const saving = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

const form = ref({
  id: '',
  full_name: '',
  title: '',
  short_bio: '',
  about_me: '',
  email: '',
  whatsapp: '',
  github: '',
  linkedin: '',
  photo_url: ''
})

onMounted(async () => {
  try {
    const data = await getProfile()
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
    const data = await updateProfile(form.value)
    if (data) Object.assign(form.value, data)
    successMsg.value = 'Profile saved successfully!'
    setTimeout(() => successMsg.value = '', 3000)
  } catch (err) {
    errorMsg.value = err.message
  } finally {
    saving.value = false
  }
}
</script>
