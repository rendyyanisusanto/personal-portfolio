<template>
  <div class="flex flex-col gap-2">
    <label v-if="label" class="text-sm font-medium text-slate-700">{{ label }}</label>
    <div 
      class="border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors"
      :class="isDragging ? 'border-primary-500 bg-primary-50' : 'border-slate-300 hover:border-primary-400 bg-slate-50'"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="handleDrop"
      @click="triggerFileInput"
    >
      <input 
        type="file" 
        ref="fileInput" 
        class="hidden" 
        accept="image/*" 
        @change="handleFileSelect" 
      />
      <div v-if="previewUrl" class="relative group w-full max-w-xs">
        <img :src="previewUrl" class="w-full h-auto rounded-lg object-cover shadow-sm" />
        <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
          <span class="text-white text-sm font-medium">Click to change</span>
        </div>
      </div>
      <div v-else class="text-center">
        <Icon name="heroicons:photo" class="w-10 h-10 text-slate-400 mx-auto mb-2" />
        <p class="text-sm text-slate-600 font-medium">Click or drag image here</p>
        <p class="text-xs text-slate-400 mt-1">PNG, JPG up to 5MB</p>
      </div>
    </div>
    <div v-if="isUploading" class="text-sm text-primary-600 font-medium mt-1">
      Uploading...
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: String,
  label: String,
  bucket: { type: String, default: 'portfolio' }
})
const emit = defineEmits(['update:modelValue'])
const supabase = useSupabaseClient()

const fileInput = ref(null)
const previewUrl = ref(props.modelValue || null)
const isDragging = ref(false)
const isUploading = ref(false)

watch(() => props.modelValue, (newVal) => {
  if (newVal !== previewUrl.value) {
    previewUrl.value = newVal
  }
})

const triggerFileInput = () => {
  if (fileInput.value) fileInput.value.click()
}

const handleFileSelect = async (event) => {
  const file = event.target.files?.[0]
  if (file) await uploadFile(file)
}

const handleDrop = async (event) => {
  isDragging.value = false
  const file = event.dataTransfer?.files?.[0]
  if (file && file.type.startsWith('image/')) {
    await uploadFile(file)
  }
}

const uploadFile = async (file) => {
  isUploading.value = true
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`
    const filePath = `${fileName}`

    const { error: uploadError } = await supabase.storage
      .from(props.bucket)
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage.from(props.bucket).getPublicUrl(filePath)
    const publicUrl = data.publicUrl
    
    previewUrl.value = publicUrl
    emit('update:modelValue', publicUrl)
  } catch (err) {
    alert(err.message)
  } finally {
    isUploading.value = false
    if (fileInput.value) fileInput.value.value = ''
  }
}
</script>
