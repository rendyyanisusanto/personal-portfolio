<template>
  <Head>
    <Title v-if="seoData.title">{{ seoData.title }}</Title>
    <Meta v-if="seoData.description" name="description" :content="seoData.description" />
  </Head>
</template>

<script setup>
const props = defineProps({
  item: Object,
  defaultSettings: Object
})

const { generateMeta } = useSeo()
const seoData = ref({})

watchEffect(() => {
  if (props.item || props.defaultSettings) {
    // Inject the Nuxt useSeoMeta immediately
    generateMeta(props.item, props.defaultSettings)
    
    // Fallback data for manual template injection if needed
    seoData.value = {
      title: props.item?.seo_title || props.item?.title || props.defaultSettings?.hero_title,
      description: props.item?.seo_description || props.item?.summary || props.defaultSettings?.hero_description
    }
  }
})
</script>
