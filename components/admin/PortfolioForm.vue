<template>
  <form @submit.prevent="submitForm" class="space-y-8">
    <div class="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
      <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Basic Info</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input v-model="form.title" @input="generateSlug" type="text" required class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Slug</label>
          <input v-model="form.slug" type="text" required class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">Summary</label>
        <textarea v-model="form.summary" rows="3" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"></textarea>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">Content (Markdown)</label>
        <textarea v-model="form.content" rows="10" class="w-full px-4 py-2 border border-slate-300 rounded-lg font-mono text-sm focus:ring-primary-500 focus:border-primary-500"></textarea>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Category</label>
          <input v-model="form.category" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Tech Stack (comma separated)</label>
          <input v-model="techStackInput" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500" placeholder="Vue, Nuxt, Tailwind" />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Status</label>
          <select v-model="form.status" class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div class="flex items-center gap-2 h-10">
          <input type="checkbox" id="featured" v-model="form.featured" class="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
          <label for="featured" class="text-sm font-medium text-slate-700 cursor-pointer">Featured Project</label>
        </div>
      </div>

      <div>
        <ImageUploader v-model="form.cover_image" label="Cover Image" bucket="portfolio" />
      </div>
    </div>

    <div class="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
      <h3 class="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">SEO Settings</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">SEO Title</label>
          <input v-model="form.seo_title" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">SEO Keywords</label>
          <input v-model="form.seo_keywords" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg" />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">SEO Description</label>
        <textarea v-model="form.seo_description" rows="2" class="w-full px-4 py-2 border border-slate-300 rounded-lg"></textarea>
      </div>

      <div>
        <ImageUploader v-model="form.og_image" label="Open Graph Image (optional override)" bucket="og-images" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Canonical URL</label>
          <input v-model="form.canonical_url" type="text" class="w-full px-4 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Meta Robots</label>
          <select v-model="form.meta_robots" class="w-full px-4 py-2 border border-slate-300 rounded-lg">
            <option value="index,follow">Index, Follow</option>
            <option value="noindex,nofollow">No Index, No Follow</option>
          </select>
        </div>
      </div>
    </div>

    <div class="flex justify-end gap-4">
      <NuxtLink to="/admin/portfolio" class="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
        Cancel
      </NuxtLink>
      <PrimaryButton type="submit" :disabled="saving">{{ saving ? 'Saving...' : 'Save Portfolio' }}</PrimaryButton>
    </div>
  </form>
</template>

<script setup>
import { slugify } from '@/utils/slugify'

const props = defineProps({
  initialData: { type: Object, default: () => ({}) },
  saving: { type: Boolean, default: false }
})
const emit = defineEmits(['save'])

const form = ref({
  title: '', slug: '', summary: '', content: '', cover_image: '', 
  tech_stack: [], category: '', status: 'draft', featured: false,
  seo_title: '', seo_description: '', seo_keywords: '', og_image: '',
  canonical_url: '', meta_robots: 'index,follow',
  ...props.initialData
})

const techStackInput = ref(form.value.tech_stack?.join(', ') || '')

watch(() => props.initialData, (newVal) => {
  if (Object.keys(newVal).length) {
    Object.assign(form.value, newVal)
    techStackInput.value = form.value.tech_stack?.join(', ') || ''
  }
}, { deep: true })

const generateSlug = () => {
  if (!form.value.slug || form.value.slug === slugify(form.value.title.slice(0, -1))) {
    form.value.slug = slugify(form.value.title)
  }
}

const submitForm = () => {
  form.value.tech_stack = techStackInput.value.split(',').map(s => s.trim()).filter(Boolean)
  emit('save', form.value)
}
</script>
