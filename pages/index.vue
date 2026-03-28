<template>
  <div>
    <!-- The generic useSeo component takes care of injecting correct meta data -->
    <Head>
      <Title>{{ settings?.hero_title || 'Portfolio' }}</Title>
    </Head>
    <HeroSection :profile="profile" :settings="settings" />
    
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader title="About Me" />
            <div class="prose prose-slate prose-lg">
              <p>{{ profile?.about_me || 'I am a passionate software engineer with extensive experience in creating production-ready applications.' }}</p>
            </div>
            <div class="mt-8 flex gap-4">
              <a v-if="profile?.github" :href="profile.github" target="_blank" class="p-3 bg-slate-50 rounded-lg text-slate-600 hover:text-primary-600 transition-colors">
                <Icon name="pajamas:github" class="w-6 h-6" />
              </a>
              <a v-if="profile?.linkedin" :href="profile.linkedin" target="_blank" class="p-3 bg-slate-50 rounded-lg text-slate-600 hover:text-primary-600 transition-colors">
                <Icon name="pajamas:linkedin" class="w-6 h-6" />
              </a>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:-translate-y-1 transition-transform">
              <Icon name="heroicons:code-bracket" class="w-8 h-8 text-primary-600 mb-4" />
              <h4 class="text-lg font-bold text-slate-900 mb-2">Frontend</h4>
              <p class="text-sm text-slate-600">Vue, Nuxt, Tailwind CSS</p>
            </div>
            <div class="bg-slate-50 p-6 rounded-2xl border border-slate-100 mt-8 hover:-translate-y-1 transition-transform">
              <Icon name="heroicons:server" class="w-8 h-8 text-primary-600 mb-4" />
              <h4 class="text-lg font-bold text-slate-900 mb-2">Backend</h4>
              <p class="text-sm text-slate-600">Node.js, Supabase, DBs</p>
            </div>
            <div class="bg-slate-50 p-6 rounded-2xl border border-slate-100 -mt-8 hover:-translate-y-1 transition-transform">
              <Icon name="heroicons:cloud" class="w-8 h-8 text-primary-600 mb-4" />
              <h4 class="text-lg font-bold text-slate-900 mb-2">Architecture</h4>
              <p class="text-sm text-slate-600">System Design, Scalability</p>
            </div>
            <div class="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:-translate-y-1 transition-transform">
              <Icon name="heroicons:academic-cap" class="w-8 h-8 text-primary-600 mb-4" />
              <h4 class="text-lg font-bold text-slate-900 mb-2">Education</h4>
              <p class="text-sm text-slate-600">Mentoring, Writing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { getProfile } = useProfile()
const { getSettings } = useSiteSettings()
const { generateMeta } = useSeo()

const { data: profile } = await useAsyncData('profile', () => getProfile())
const { data: settings } = await useAsyncData('settings', () => getSettings())

if (settings.value) {
  generateMeta(settings.value, settings.value)
}
</script>
