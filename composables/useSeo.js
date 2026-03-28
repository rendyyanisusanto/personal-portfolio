export const useSeo = () => {
  const generateMeta = (item, defaultSettings) => {
    const title = item?.seo_title || item?.title || defaultSettings?.default_seo_title || 'Portfolio'
    const description = item?.seo_description || item?.summary || item?.excerpt || defaultSettings?.default_seo_description || 'Personal Portfolio Website'
    const image = item?.og_image || item?.cover_image || defaultSettings?.default_og_image || '/photo1.png'
    
    useSeoMeta({
      title,
      description,
      ogTitle: title,
      ogDescription: description,
      ogImage: image,
      twitterCard: 'summary_large_image',
    })

    if (item?.meta_robots) {
      useHead({
        meta: [{ name: 'robots', content: item.meta_robots }]
      })
    }
  }

  return { generateMeta }
}
